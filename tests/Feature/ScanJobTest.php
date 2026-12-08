<?php

use App\Models\ScanJob;
use App\Models\ScanProfile;
use App\Models\Target;
use App\Models\User;
use App\Models\Vulnerability;
use Illuminate\Support\Facades\Http;

function scanProfile(): ScanProfile
{
    return ScanProfile::create([
        'name' => 'Test Profile',
        'zap_scan_policy' => 'Default Policy',
        'spider_enabled' => true,
        'active_scan_enabled' => false,
        'max_duration_minutes' => 10,
    ]);
}

function scanTarget(User $user, ScanProfile $profile): Target
{
    $target = new Target([
        'name' => 'internal.test',
        'target_url' => 'http://internal.test',
        'target_type' => 'web',
        'environment' => 'staging',
        'is_verified' => true,
    ]);
    $target->scanProfile()->associate($profile);
    $target->creator()->associate($user);
    $target->save();

    return $target;
}

test('target creation only registers the target, it does not start a scan', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $profile = scanProfile();

    $this->actingAs($checker)->post(route('targets.store'), [
        'address' => 'http://internal.test',
        'scan_profile_id' => $profile->id,
    ])->assertRedirect();

    expect(Target::query()->firstOrFail()->is_verified)->toBeFalse()
        ->and(ScanJob::count())->toBe(0);
});

test('an unverified target cannot be scanned', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $profile = scanProfile();
    $target = scanTarget($checker, $profile);
    $target->is_verified = false;
    $target->save();

    $this->actingAs($checker)->post(route('scan-jobs.store'), [
        'target_id' => $target->id,
        'scan_profile_id' => $profile->id,
    ])->assertForbidden();

    expect(ScanJob::count())->toBe(0);
});

test('a verified target can be scanned', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $profile = scanProfile();
    $target = scanTarget($checker, $profile);

    $this->actingAs($checker)->post(route('scan-jobs.store'), [
        'target_id' => $target->id,
        'scan_profile_id' => $profile->id,
    ])->assertRedirect();

    $job = ScanJob::query()->firstOrFail();

    expect($job->target_id)->toBe($target->id)
        ->and($job->status)->toBe('queued')
        ->and($job->progress)->toBe(0);
});

test('ZAP progress marks the scan job completed at 100', function () {
    $user = User::factory()->create();
    $profile = scanProfile();
    $target = scanTarget($user, $profile);

    $job = new ScanJob([
        'zap_scan_id' => '7',
        'status' => 'running',
        'progress' => 40,
        'started_at' => now()->subMinutes(5),
    ]);
    $job->target()->associate($target);
    $job->scanProfile()->associate($profile);
    $job->save();

    Http::fake([
        '*spider/view/status*' => Http::response(['status' => '100']),
    ]);

    $this->actingAs($user)->get(route('scan'))->assertOk();

    $job->refresh();

    expect($job->progress)->toBe(100)
        ->and($job->status)->toBe('completed')
        ->and($job->finished_at)->not->toBeNull();
});

test('ZAP alerts are stored as vulnerabilities when the scan completes', function () {
    $user = User::factory()->create();
    $profile = scanProfile();
    $target = scanTarget($user, $profile);

    $job = new ScanJob([
        'zap_scan_id' => '9',
        'status' => 'running',
        'progress' => 80,
        'started_at' => now()->subMinutes(2),
    ]);
    $job->target()->associate($target);
    $job->scanProfile()->associate($profile);
    $job->save();

    Http::fake([
        '*spider/view/status*' => Http::response(['status' => '100']),
        '*core/view/alerts*' => Http::response(['alerts' => [
            [
                'pluginId' => '10109',
                'alert' => 'Modern Web Application',
                'risk' => 'Informational',
                'cweid' => '-1',
                'url' => 'http://internal.test/',
                'param' => '',
                'attack' => '',
                'method' => 'GET',
                'evidence' => '',
                'solution' => '',
                'tags' => [],
            ],
            [
                'pluginId' => '10020',
                'alert' => 'Missing Anti-clickjacking Header',
                'risk' => 'Medium',
                'cweid' => '1021',
                'url' => 'http://internal.test/',
                'param' => '',
                'attack' => '',
                'method' => 'GET',
                'evidence' => '<html>',
                'solution' => 'Set X-Frame-Options.',
                'tags' => ['OWASP_2021_A05' => 'Security Misconfiguration'],
            ],
        ]]),
    ]);

    $this->actingAs($user)->get(route('scan'))->assertOk();

    $vulnerabilities = Vulnerability::query()->orderBy('id')->get();

    expect($vulnerabilities)->toHaveCount(2);

    $informational = $vulnerabilities->firstWhere('title', 'Modern Web Application');
    $vulnerability = $vulnerabilities->firstWhere('title', 'Missing Anti-clickjacking Header');

    expect($informational->cwe_id)->toBeNull()
        ->and($vulnerability->scan_job_id)->toBe($job->id)
        ->and($vulnerability->target_id)->toBe($target->id)
        ->and($vulnerability->severity)->toBe('medium')
        ->and($vulnerability->cwe_id)->toBe(1021)
        ->and($vulnerability->owasp_category)->toBe('A05:2021')
        ->and($vulnerability->status)->toBe('open')
        ->and($vulnerability->parameter)->toBeNull()
        ->and($vulnerability->attack_payload)->toBeNull()
        ->and($vulnerability->evidence_request)->toBe('GET http://internal.test/')
        ->and($vulnerability->fingerprint)->toHaveLength(64);
});

test('starting a scan job from scan center saves progress in db and syncs to completion', function () {
    $user = User::factory()->create();
    $profile = scanProfile();
    $target = scanTarget($user, $profile);

    Http::fake([
        '*spider/view/status*' => Http::sequence()
            ->push(['status' => '35'])
            ->push(['status' => '100']),
        '*core/view/alerts*' => Http::response(['alerts' => []]),
    ]);

    $this->actingAs($user)->post(route('scan-jobs.store'), [
        'target_id' => $target->id,
        'scan_profile_id' => $profile->id,
        'zap_scan_id' => '0',
    ])->assertRedirect();

    $job = ScanJob::query()->firstOrFail();

    expect($job->zap_scan_id)->toBe('0')
        ->and($job->status)->toBe('running')
        ->and($job->progress)->toBe(35)
        ->and($job->finished_at)->toBeNull();

    $this->actingAs($user)->get(route('scan'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Admin/ScanPage')
            ->where('activeScan', null)
            ->where('recentScans.0.id', $job->id)
            ->where('recentScans.0.progress', 100)
            ->where('recentScans.0.status', 'completed')
        );

    $job->refresh();

    expect($job->progress)->toBe(100)
        ->and($job->status)->toBe('completed')
        ->and($job->finished_at)->not->toBeNull();
});
