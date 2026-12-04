<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Department;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class DepartmentController extends Controller
{
    // GET: Menampilkan semua department
    public function index(Request $request)
    {
        $perPage = min(max($request->integer('per_page', 15), 1), 100);

        $departments = Department::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->search;

                $query->where(function ($q) use ($search) {
                    $q->where('code', 'ILIKE', "%{$search}%")
                        ->orWhere('name', 'ILIKE', "%{$search}%");
                });
            })
            ->orderBy('name')
            ->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Data department berhasil diambil.',
            'data' => $departments,
        ], 200);
    }

    // POST: Menambahkan department
    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:50', 'unique:departements,code'],
            'name' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $department = Department::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Department berhasil ditambahkan.',
            'data' => $department,
        ], 201);
    }

    // GET: Menampilkan detail department
    public function show(Department $department)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail department berhasil diambil.',
            'data' => $department->loadCount('karyawans'),
        ], 200);
    }

    // PUT/PATCH: Memperbarui department
    public function update(Request $request, Department $department)
    {
        $validated = $request->validate([
            'code' => [
                'required',
                'string',
                'max:50',
                Rule::unique('departements', 'code')->ignore($department->id),
            ],
            'name' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $department->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Department berhasil diperbarui.',
            'data' => $department->fresh(),
        ], 200);
    }

    // DELETE: Menghapus department
    public function destroy(Department $department)
    {
        if ($department->karyawans()->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Department tidak dapat dihapus karena masih digunakan oleh karyawan.',
            ], 409);
        }

        $department->delete();

        return response()->json([
            'success' => true,
            'message' => 'Department berhasil dihapus.',
        ], 200);
    }
}
