<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Override;

class AttendanceQrCode extends Model
{
    protected $fillable = [
        'work_location_id',
        'token',
        'valid_from',
        'valid_until',
        'expires_at',
        'is_active',
        'created_by',
    ];

    #[Override]
    protected function casts()
    {
        return [
            'valid_from' => 'datetime',
            'valid_until' => 'datetime',
            'expires_at' => 'datetime',
            'is_active' => 'boolean',
        ];
    }

    // Relari ke Lokasi kerja
    public function workLocation(): BelongsTo
    {
        return $this->belongsTo(
            WorkLocation::class,
            'work_location_id'
        );
    }

    // Relasi ke user pembuat QR
    public function creator(): BelongsTo
    {

        return $this->belongsTo(
            User::class,
            'created_by'
        );
    }

    // Pengecekkan apakah QR masih berlaku
    public function isValid(): bool
    {
        return $this->is_active
            && $this->valid_from !== null
            && now()->greaterThanOrEqualTo($this->valid_from)
            && now()->lessThan($this->expires_at);
    }
}
