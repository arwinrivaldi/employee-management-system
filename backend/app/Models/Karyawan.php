<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Override;

class Karyawan extends Model
{
    protected $table = 'karyawans';

    protected $fillable = [
        'nama',
        'alamat',
        'jabatan',
        'email',
        'umur',
        'user_id',
        'department_id',
        'position_id',
        'work_shift_id',
        'work_location_id',
    ];

    protected function casts()
    {
        return [
            'umur' => 'integer',
        ];
    }

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class, 'department_id');
    }

    public function position(): BelongsTo
    {
        return $this->belongsTo(Position::class, 'position_id');
    }

    public function workShift(): BelongsTo
    {
        return $this->belongsTo(WorkShift::class, 'work_shift_id');
    }

    public function workLocation(): BelongsTo
    {
        return $this->belongsTo(WorkLocation::class, 'work_location_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function attendanceLogs(): HasMany
    {
        return $this->hasMany(AttendanceLog::class);
    }

    public function leaveRequest(): HasMany
    {
        return $this->hasMany(LeaveRequest::class);
    }

    public function WfaRequests(): HasMany
    {
        return $this->hasMany(WfaRequest::class);
    }

    public function overtimeRequests(): HasMany
    {
        return $this->hasMany(OvertimeRequest::class);
    }
}
