<?php

use App\Models\ScanProfile;
use App\Models\Target;
use App\Models\User;
use Illuminate\Support\Facades\Http;

function approvalProfile(): ScanProfile
{
    return ScanProfile::create([
        'name' => 'Approval Profile',
        'zap_scan_policy' => 'Default Policy',
        'spider_enabled' => true,
        'active_scan_enabled' => false,
        'max_duration_minutes' => 10,
    ]);
}

test('admin checker can register a target', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $profile = approvalProfile();

    $this->actingAs($checker)->post(route('targets.store'), [
        'address' => 'http://checker.test',
        'scan_profile_id' => $profile->id,
    ])->assertRedirect();

    $target = Target::query()->firstOrFail();

    expect($target->target_url)->toBe('http://checker.test')
        ->and($target->is_verified)->toBeFalse();
});

test('admin approver cannot register a target', function () {
    $approver = User::factory()->create(['role' => User::ROLE_APPROVER]);
    $profile = approvalProfile();

    $this->actingAs($approver)->post(route('targets.store'), [
        'address' => 'http://approver.test',
        'scan_profile_id' => $profile->id,
    ])->assertForbidden();

    expect(Target::count())->toBe(0);
});

test('admin checker cannot approve a target', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $target = new Target([
        'name' => 'pending.test',
        'target_url' => 'http://pending.test',
        'target_type' => 'web',
        'environment' => 'staging',
        'is_verified' => false,
    ]);
    $target->creator()->associate($checker);
    $target->save();

    $this->actingAs($checker)
        ->patch(route('targets.verify', $target))
        ->assertForbidden();

    expect($target->refresh()->is_verified)->toBeFalse();
});

test('admin approver can approve a target', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $approver = User::factory()->create(['role' => User::ROLE_APPROVER]);
    $target = new Target([
        'name' => 'pending.test',
        'target_url' => 'http://pending.test',
        'target_type' => 'web',
        'environment' => 'staging',
        'is_verified' => false,
    ]);
    $target->creator()->associate($checker);
    $target->save();

    $this->actingAs($approver)
        ->patch(route('targets.verify', $target))
        ->assertRedirect();

    expect($target->refresh()->is_verified)->toBeTrue();
});

test('ZAP spider start is refused for an unverified target', function () {
    Http::fake();

    $this->getJson('/api/addtask?url=http://not-approved.test')
        ->assertForbidden();

    Http::assertNothingSent();
});

test('ZAP spider start is allowed for a verified target', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $profile = approvalProfile();
    $target = new Target([
        'name' => 'approved.test',
        'target_url' => 'http://approved.test',
        'target_type' => 'web',
        'environment' => 'staging',
        'is_verified' => true,
    ]);
    $target->scanProfile()->associate($profile);
    $target->creator()->associate($checker);
    $target->save();

    Http::fake([
        '*spider/action/scan*' => Http::response(['scan' => '99']),
    ]);

    $this->getJson('/api/addtask?url=http://approved.test')
        ->assertOk()
        ->assertJsonPath('success', true);
});
