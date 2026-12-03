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
 * @property string $format
 * @property string $file_path
 * @property string|null $executive_summary
 * @property int|null $target_id
 * @property int|null $generated_by
 * @property Carbon|null $created_at
 * @property-read Target|null $target
 * @property-read User|null $generatedBy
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

    public function generatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'generated_by');
    }
}
