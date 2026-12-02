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
 * @property string $name
 * @property string|null $target_url
 * @property string|null $api_spec_url
 * @property string $target_type
 * @property string $environment
 * @property bool $is_verified
 * @property string|null $verification_token
 * @property string|null $allowlist_note
 * @property int $created_by
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read User $creator
 * @property-read Collection<int, ScanJob> $scanJobs
 * @property-read Collection<int, Vulnerability> $vulnerabilities
 * @property-read Collection<int, Report> $reports
 */
#[Fillable(['name', 'target_url', 'api_spec_url', 'target_type', 'environment', 'is_verified', 'verification_token', 'allowlist_note'])]
class Target extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_verified' => 'boolean',
        ];
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function scanJobs(): HasMany
    {
        return $this->hasMany(ScanJob::class);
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
