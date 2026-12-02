<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $target_id
 * @property int $scan_profile_id
 * @property string|null $zap_scan_id
 * @property string $status
 * @property int $progress
 * @property Carbon|null $started_at
 * @property Carbon|null $finished_at
 * @property int $summary_high
 * @property int $summary_medium
 * @property int $summary_low
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Target $target
 * @property-read ScanProfile $scanProfile
 * @property-read Collection<int, Vulnerability> $vulnerabilities
 * @property-read Collection<int, Report> $reports
 */
#[Fillable(['zap_scan_id', 'status', 'progress', 'started_at', 'finished_at', 'summary_high', 'summary_medium', 'summary_low'])]
class ScanJob extends Model
{
    /**
     * The model's default values for attributes.
     *
     * @var array<string, mixed>
     */
    protected $attributes = [
        'status' => 'queued',
        'progress' => 0,
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'progress' => 'integer',
            'started_at' => 'datetime',
            'finished_at' => 'datetime',
            'summary_high' => 'integer',
            'summary_medium' => 'integer',
            'summary_low' => 'integer',
        ];
    }

    public function target(): BelongsTo
    {
        return $this->belongsTo(Target::class);
    }

    public function scanProfile(): BelongsTo
    {
        return $this->belongsTo(ScanProfile::class);
    }

    public function vulnerabilities(): HasMany
    {
        return $this->hasMany(Vulnerability::class);
    }

    public function reports(): HasMany
    {
        return $this->hasMany(Report::class);
    }
}
