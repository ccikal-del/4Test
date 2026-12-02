<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $title
 * @property string $scope_type
 * @property int|null $target_id
 * @property int|null $scan_job_id
 * @property string $format
 * @property string $file_path
 * @property int $generated_by
 * @property string|null $executive_summary
 * @property Carbon|null $created_at
 * @property-read Target|null $target
 * @property-read ScanJob|null $scanJob
 * @property-read User $generatedBy
 */
#[Fillable(['title', 'scope_type', 'format', 'file_path', 'executive_summary'])]
class Report extends Model
{
    /**
     * Immutable archive: reports are never updated after creation.
     */
    const UPDATED_AT = null;

    public function target(): BelongsTo
    {
        return $this->belongsTo(Target::class);
    }

    public function scanJob(): BelongsTo
    {
        return $this->belongsTo(ScanJob::class);
    }

    public function generatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'generated_by');
    }
}
