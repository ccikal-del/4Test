<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property Carbon|null $email_verified_at
 * @property string $password
 * @property string $role
 * @property string|null $remember_token
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Collection<int, Target> $createdTargets
 * @property-read Collection<int, Vulnerability> $approvedVulnerabilities
 * @property-read Collection<int, VulnerabilityReview> $vulnerabilityReviews
 * @property-read Collection<int, Report> $generatedReports
 */
#[Fillable(['name', 'email', 'password', 'role'])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    public const ROLE_CHECKER = 'admin_checker';

    public const ROLE_APPROVER = 'admin_approver';

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function isChecker(): bool
    {
        return $this->role === self::ROLE_CHECKER;
    }

    public function isApprover(): bool
    {
        return $this->role === self::ROLE_APPROVER;
    }

    public function createdTargets(): HasMany
    {
        return $this->hasMany(Target::class, 'created_by');
    }

    public function approvedVulnerabilities(): HasMany
    {
        return $this->hasMany(Vulnerability::class, 'approved_by');
    }

    public function vulnerabilityReviews(): HasMany
    {
        return $this->hasMany(VulnerabilityReview::class, 'reviewer_id');
    }

    public function generatedReports(): HasMany
    {
        return $this->hasMany(Report::class, 'generated_by');
    }
}
