<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Override;

class AttendancePhoto extends Model
{
    protected $fillable = [
        'attendance_id',
        'photo_type',
        'photo_path',
        'storage_disk',
        'captured_at',
    ];

    #[Override]
    protected function casts(): array
    {
        return [
            'captured_at' => 'datetime',
        ];
    }

    public function attendance(): BelongsTo
    {
        return $this->belongsTo(Attendance::class, 'attendance_id');
    }
}
