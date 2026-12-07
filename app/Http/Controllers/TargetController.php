<?php

namespace App\Http\Controllers;

use App\Models\ScanJob;
use App\Models\ScanProfile;
use App\Models\Target;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TargetController extends Controller
{
    public function index(): Response
    {
        $scanProfiles = ScanProfile::query()
            ->orderBy('id')
            ->get();

        $defaultProfile = $scanProfiles->first();

        $targets = Target::query()
            ->with(['creator', 'scanJobs.scanProfile'])
            ->latest()
            ->get()
            ->map(static function (Target $target) use ($defaultProfile): array {
                $latestJob = $target->scanJobs->sortByDesc('id')->first();
                $creatorName = $target->creator->name ?? 'System';
                $status = $target->is_verified ? 'verified' : 'unverified';

                $subtitleParts = array_filter([
                    strtoupper($target->environment),
                    strtoupper($target->target_type),
                ]);

                return [
                    'id' => $target->id,
                    'name' => $target->name,
                    'address' => $target->target_url,
                    'subtitle' => implode(' • ', $subtitleParts),
                    'icon' => match ($target->target_type) {
                        'api' => 'hub',
                        'web' => 'cloud',
                        default => 'dns',
                    },
                    'targetType' => $target->target_type,
                    'environment' => $target->environment,
                    'profile' => $latestJob?->scanProfile?->name ?? $defaultProfile?->name ?? 'Unassigned',
                    'profileId' => $latestJob?->scan_profile_id ?? $defaultProfile?->id,
                    'status' => $status,
                    'addedBy' => $creatorName,
                    'initial' => strtoupper(substr($creatorName, 0, 1)),
                    'latestScanStatus' => $latestJob?->status,
                    'latestScanId' => $latestJob?->id,
                ];
            })
            ->values()
            ->all();

        $profilesPayload = $scanProfiles->map(static fn (ScanProfile $profile): array => [
            'id' => $profile->id,
            'name' => $profile->name,
            'zapScanPolicy' => $profile->zap_scan_policy,
            'maxDurationMinutes' => $profile->max_duration_minutes,
            'spiderEnabled' => $profile->spider_enabled,
            'activeScanEnabled' => $profile->active_scan_enabled,
        ])->values()->all();

        $latestJob = ScanJob::query()
            ->with('target')
            ->latest('id')
            ->first();

        return Inertia::render('Admin/ManagementPage', [
            'targets' => $targets,
            'scanProfiles' => $profilesPayload,
            'latestJobMeta' => $latestJob !== null ? [
                'id' => $latestJob->id,
                'status' => $latestJob->status,
                'targetName' => $latestJob->target->name,
                'updatedAt' => $latestJob->updated_at?->format('H:i:s \U\T\C'),
            ] : null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'address' => ['required', 'string', 'max:255'],
            'name' => ['nullable', 'string', 'max:255'],
            'target_type' => ['nullable', 'in:web,api'],
            'environment' => ['nullable', 'string', 'max:50'],
            'scan_profile_id' => ['nullable', 'exists:scan_profiles,id'],
            'zap_scan_id' => ['nullable', 'string', 'max:255'],
        ]);

        $creator = $request->user() ?? User::query()->firstOrFail();

        $address = trim($validated['address']);
        $parsedHost = parse_url($address, PHP_URL_HOST);
        $name = $validated['name'] ?? ($parsedHost ?: $address);

        $target = new Target([
            'name' => $name,
            'target_url' => $address,
            'target_type' => $validated['target_type'] ?? (str_contains(strtolower($address), 'api') ? 'api' : 'web'),
            'environment' => $validated['environment'] ?? 'staging',
            'is_verified' => false,
        ]);
        $profile = null;
        if (! empty($validated['scan_profile_id'])) {
            $profile = ScanProfile::query()->findOrFail($validated['scan_profile_id']);
            $target->scanProfile()->associate($profile);
        }
        $target->creator()->associate($creator);
        $target->save();

        // ZAP starts the spider when /addtask is called, so store its scan id as a scan job.
        if ($profile !== null && ! empty($validated['zap_scan_id'])) {
            $scanJob = new ScanJob([
                'zap_scan_id' => $validated['zap_scan_id'],
                'status' => 'running',
                'progress' => 0,
                'started_at' => now(),
            ]);
            $scanJob->target()->associate($target);
            $scanJob->scanProfile()->associate($profile);
            $scanJob->save();
        }

        return back();
    }

    public function verify(Target $target): RedirectResponse
    {
        $target->is_verified = true;
        $target->save();

        return back();
    }

    public function destroy(Target $target): RedirectResponse
    {
        $target->delete();

        return back();
    }
}
