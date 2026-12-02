<?php

use Database\Seeders\PentestDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

test('admin pages load real seeded data from controllers', function () {
    $this->seed(PentestDataSeeder::class);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/GlobalPage')
            ->has('audits', 2)
            ->has('trendSeries', 3)
            ->where('summary.totalRepositories', 2)
        );

    $this->get(route('management'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ManagementPage')
            ->has('targets', 2)
            ->has('scanProfiles', 3)
        );

    $this->get(route('targets.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ManagementPage')
            ->has('targets', 2)
        );

    $this->get(route('scan'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ScanPage')
            ->has('targets', 2)
            ->has('scanProfiles', 3)
            ->has('recentScans', 2)
            ->where('activeScan.status', 'queued')
        );

    $this->get(route('scan-profiles.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ScanPage')
            ->has('scanProfiles', 3)
        );

    $this->get(route('vulnerability'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/VulnerabilityPage')
            ->has('vulnerabilities', 5)
            ->has('targets', 2)
        );

    $this->get(route('vulnerabilities.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/VulnerabilityPage')
            ->has('vulnerabilities', 5)
        );

    $this->get(route('report'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ReportPage')
            ->has('projects', 2)
            ->has('reports', 1)
            ->where('overview.totalMitigated', 1)
        );

    $this->get(route('reports.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ReportPage')
            ->has('reports', 1)
        );
});
