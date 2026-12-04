<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Override;

class AttendanceLog extends Model
{
    protected $fillable = [
        'attendance_id',
        'karyawan_id',
        'activity',
        'description',
        'latitude',
        'longitude',
        'ip_address',
        'user_agent',
        'metadata',
    ];

    #[Override]
    protected function casts(): array
    {
        return [
            'latitude' => 'decimal:7',
            'longitude' => 'decimal:7',
            'metadata' => 'array',
        ];
    }

    public function attendance(): BelongsTo
    {
        return $this->belongsTo(Attendance::class);
    }

    public function karyawan(): BelongsTo
    {
        return $this->belongsTo(Karyawan::class);
    }
}
