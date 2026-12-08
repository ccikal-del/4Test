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
    public function index(Request $request): Response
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
            'permissions' => [
                'canCreateTarget' => $request->user()?->isChecker() ?? false,
                'canApproveTarget' => $request->user()?->isApprover() ?? false,
            ],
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
        abort_unless($request->user()?->isChecker() ?? false, 403);

        $validated = $request->validate([
            'address' => ['required', 'string', 'max:255'],
            'name' => ['nullable', 'string', 'max:255'],
            'target_type' => ['nullable', 'in:web,api'],
            'environment' => ['nullable', 'string', 'max:50'],
            'scan_profile_id' => ['nullable', 'exists:scan_profiles,id'],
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
        if (! empty($validated['scan_profile_id'])) {
            $target->scanProfile()->associate(ScanProfile::query()->findOrFail($validated['scan_profile_id']));
        }
        $target->creator()->associate($creator);
        $target->save();

        return back();
    }

    public function verify(Request $request, Target $target): RedirectResponse
    {
        abort_unless($request->user()?->isApprover() ?? false, 403);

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
