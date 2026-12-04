<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AttendanceQrCode extends Model
{
    /**
     * Masa berlaku Dynamic QR dalam detik (BR-05 / FR-QR-02).
     */
    public const TTL_SECONDS = 60;

    protected $fillable = [
        'work_location_id',
        'token',
        'valid_from',
        'expires_at',
        'is_active',
        'created_by',
    ];

    /**
     * Hash token tidak pernah ikut diserialisasi ke response.
     */
    protected $hidden = [
        'token',
    ];

    protected function casts(): array
    {
        return [
            'valid_from' => 'datetime',
            'expires_at' => 'datetime',
            'is_active' => 'boolean',
        ];
    }

    // Relasi ke lokasi kerja
    public function workLocation(): BelongsTo
    {
        return $this->belongsTo(WorkLocation::class, 'work_location_id');
    }

    // Relasi ke user pembuat QR
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * Hash SHA-256 dari raw token (FR-QR-03).
     */
    public static function hashToken(string $rawToken): string
    {
        return hash('sha256', $rawToken);
    }

    /**
     * QR yang aktif dan sedang dalam rentang waktu berlaku menurut waktu server.
     */
    public function scopeCurrentlyValid(Builder $query, ?CarbonInterface $at = null): Builder
    {
        $at ??= now();

        return $query->where('is_active', true)
            ->whereNotNull('valid_from')
            ->whereNotNull('expires_at')
            ->where('valid_from', '<=', $at)
            ->where('expires_at', '>', $at);
    }

    public function isNotYetValid(?CarbonInterface $at = null): bool
    {
        $at ??= now();

        return $this->valid_from === null || $at->lessThan($this->valid_from);
    }

    public function isExpired(?CarbonInterface $at = null): bool
    {
        $at ??= now();

        return $this->expires_at === null || $at->greaterThanOrEqualTo($this->expires_at);
    }

    // Pengecekan apakah QR masih berlaku (aktif, sudah mulai, belum expired)
    public function isValid(?CarbonInterface $at = null): bool
    {
        return $this->is_active
            && !$this->isNotYetValid($at)
            && !$this->isExpired($at);
    }

    /**
     * Sisa detik sebelum QR expired (minimal 0).
     */
    public function secondsRemaining(?CarbonInterface $at = null): int
    {
        $at ??= now();

        if ($this->expires_at === null) {
            return 0;
        }

        return max(0, (int) ceil($at->diffInSeconds($this->expires_at, false)));
    }
}
