<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Karyawan;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class KaryawanController extends Controller
{
    // GET: Menampilkan seluruh data karyawan
    public function index(Request $request)
    {
        $perPage = min(max($request->integer('per_page', 15), 1), 100);

        $karyawans = Karyawan::with([
            'department',
            'position',
            'workShift',
            'workLocation',
            'user.roles',
        ])
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->search;

                $query->where(function ($q) use ($search) {
                    $q->where('nama', 'ILIKE', "%{$search}%")
                        ->orWhere('email', 'ILIKE', "%{$search}%")
                        ->orWhere('jabatan', 'ILIKE', "%{$search}%");
                });
            })
            ->orderBy('nama')
            ->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Data karyawan berhasil diambil.',
            'data' => $karyawans,
        ], 200);
    }

    // POST: Menambahkan karyawan
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:karyawans,email'],
            'alamat' => ['required', 'string', 'max:255'],
            'jabatan' => ['required', 'string', 'max:255'],
            'umur' => ['required', 'integer', 'min:18', 'max:100'],

            'user_id' => [
                'nullable',
                'integer',
                'exists:users,id',
                'unique:karyawans,user_id',
            ],

            'department_id' => [
                'nullable',
                'integer',
                'exists:departements,id',
            ],

            'position_id' => [
                'nullable',
                'integer',
                'exists:positions,id',
            ],

            'work_shift_id' => [
                'nullable',
                'integer',
                'exists:work_shifts,id',
            ],

            'work_location_id' => [
                'nullable',
                'integer',
                'exists:work_locations,id',
            ],
        ]);

        $karyawan = Karyawan::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Data karyawan berhasil ditambahkan.',
            'data' => $karyawan->load([
                'department',
                'position',
                'workShift',
                'workLocation',
                'user.roles',
            ]),
        ], 201);
    }

    // GET: Detail karyawan
    public function show(Karyawan $karyawan)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail karyawan berhasil diambil.',
            'data' => $karyawan->load([
                'department',
                'position',
                'workShift',
                'workLocation',
                'user.roles',
            ]),
        ], 200);
    }

    // PUT/PATCH: Memperbarui karyawan
    public function update(Request $request, Karyawan $karyawan)
    {
        $validated = $request->validate([
            'nama' => ['sometimes', 'required', 'string', 'max:255'],

            'email' => [
                'sometimes',
                'required',
                'email',
                'max:255',
                Rule::unique('karyawans', 'email')->ignore($karyawan->id),
            ],

            'alamat' => ['sometimes', 'required', 'string', 'max:255'],
            'jabatan' => ['sometimes', 'required', 'string', 'max:255'],
            'umur' => ['sometimes', 'required', 'integer', 'min:18', 'max:100'],

            'user_id' => [
                'sometimes',
                'nullable',
                'integer',
                'exists:users,id',
                Rule::unique('karyawans', 'user_id')->ignore($karyawan->id),
            ],

            'department_id' => ['sometimes', 'nullable', 'integer', 'exists:departements,id'],
            'position_id' => ['sometimes', 'nullable', 'integer', 'exists:positions,id'],
            'work_shift_id' => ['sometimes', 'nullable', 'integer', 'exists:work_shifts,id'],
            'work_location_id' => ['sometimes', 'nullable', 'integer', 'exists:work_locations,id'],
        ]);

        $karyawan->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Data karyawan berhasil diperbarui.',
            'data' => $karyawan->fresh()->load([
                'department',
                'position',
                'workShift',
                'workLocation',
                'user.roles',
            ]),
        ], 200);
    }

    // DELETE: Menghapus karyawan
    public function destroy(Karyawan $karyawan)
    {
        $hasHistory =
            $karyawan->attendanceLogs()->exists() ||
            $karyawan->leaveRequests()->exists() ||
            $karyawan->wfaRequests()->exists() ||
            $karyawan->overtimeRequests()->exists();

        if ($hasHistory) {
            return response()->json([
                'success' => false,
                'message' => 'Karyawan tidak dapat dihapus karena masih memiliki riwayat aktivitas. Nonaktifkan akun atau gunakan mekanisme arsip.',
            ], 409);
        }

        $karyawan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Data karyawan berhasil dihapus.',
        ], 200);
    }
}
