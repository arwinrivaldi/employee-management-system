<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\WorkShift;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class WorkShiftController extends Controller
{
    // GET: Menampilkan seluruh shift
    public function index(Request $request)
    {
        $perPage = min(max($request->integer('per_page', 15), 1), 100);

        $shifts = WorkShift::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->search;

                $query->where(function ($q) use ($search) {
                    $q->where('code', 'ILIKE', "%{$search}%")
                        ->orWhere('name', 'ILIKE', "%{$search}%");
                });
            })
            ->orderBy('start_time')
            ->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Data shift berhasil diambil.',
            'data' => $shifts,
        ], 200);
    }

    // POST: Menambahkan shift
    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:50', 'unique:work_shifts,code'],
            'name' => ['required', 'string', 'max:150'],
            'start_time' => ['required', 'date_format:H:i:s'],
            'end_time' => ['required', 'date_format:H:i:s'],
            'late_tolerance_minutes' => ['required', 'integer', 'min:0', 'max:240'],
            'break_start' => ['nullable', 'date_format:H:i:s'],
            'break_end' => ['nullable', 'date_format:H:i:s'],
            'is_overnight' => ['sometimes', 'boolean'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $shift = WorkShift::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Shift berhasil ditambahkan.',
            'data' => $shift,
        ], 201);
    }

    // GET: Detail shift
    public function show(WorkShift $workShift)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail shift berhasil diambil.',
            'data' => $workShift->loadCount('karyawans'),
        ], 200);
    }

    // PUT/PATCH: Memperbarui shift
    public function update(Request $request, WorkShift $workShift)
    {
        $validated = $request->validate([
            'code' => [
                'required',
                'string',
                'max:50',
                Rule::unique('work_shifts', 'code')->ignore($workShift->id),
            ],
            'name' => ['required', 'string', 'max:150'],
            'start_time' => ['required', 'date_format:H:i:s'],
            'end_time' => ['required', 'date_format:H:i:s'],
            'late_tolerance_minutes' => ['required', 'integer', 'min:0', 'max:240'],
            'break_start' => ['nullable', 'date_format:H:i:s'],
            'break_end' => ['nullable', 'date_format:H:i:s'],
            'is_overnight' => ['sometimes', 'boolean'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $workShift->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Shift berhasil diperbarui.',
            'data' => $workShift->fresh(),
        ], 200);
    }

    // DELETE: Menghapus shift
    public function destroy(WorkShift $workShift)
    {
        if ($workShift->karyawans()->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Shift tidak dapat dihapus karena masih digunakan oleh karyawan.',
            ], 409);
        }

        $workShift->delete();

        return response()->json([
            'success' => true,
            'message' => 'Shift berhasil dihapus.',
        ], 200);
    }
}
