<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string $zap_scan_policy
 * @property bool $spider_enabled
 * @property bool $active_scan_enabled
 * @property int $max_duration_minutes
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Collection<int, ScanJob> $scanJobs
 * @property-read Collection<int, Target> $targets
 */
#[Fillable(['name', 'zap_scan_policy', 'spider_enabled', 'active_scan_enabled', 'max_duration_minutes'])]
class ScanProfile extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'spider_enabled' => 'boolean',
            'active_scan_enabled' => 'boolean',
            'max_duration_minutes' => 'integer',
        ];
    }

    public function scanJobs(): HasMany
    {
        return $this->hasMany(ScanJob::class);
    }

    public function targets(): HasMany
    {
        return $this->hasMany(Target::class);
    }
}
