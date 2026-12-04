<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Position;
use Illuminate\Validation\Rule;
use Illuminate\Http\Request;
use Nette\Schema\Message;

class PositionController extends Controller
{
    // GET: Daftar jabatan
    public function index(Request $request)
    {
        $perPage = min(max($request->integer('per_page', 15), 1), 100);

        $positions = Position::query()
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
            'message' => 'Data jabatan berhasil diambil.',
            'data' => $positions,
        ], 200);
    }

    // Submit atau Tambah Jabatan
    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:50', 'unique:positions,code'],
            'name' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string'],
            'is_Active' => ['sometimes', 'boolean'],
        ]);

        $position = Position::create($validated);

        return response()->json()([
            'success' => true,
            'message' => 'Jabatan Telah di tambahkan.',
            'data' => $position,
        ], 201);
    }

    // Detail Jabatan
    public function show(Position $position)
    {
        return response()->json()([
            'success' => true,
            'message' => 'Detail Jabatan berhasil diambil.',
            'data' => $position->loadCount('karyawans'),
        ], 200);
    }

    // Update Jabatan
    public function update(Request $request, Position $position)
    {
        $validated = $request->validate([
            'code' => [
                'required',
                'string',
                'max:50',
                Rule::unique('positions', 'code')->ignore($position->id),
            ],
            'name' => ['required', 'string', 'max:50'],
            'description' => ['nullable', 'string'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $position->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Jabatan berhasil diperbarui',
            'data' => $position->fresh(),
        ], 200);
    }


    // Hapus Jabatan
    public function destroy(Position $position)
    {
        if ($position->karyawans()->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Jabatan tidak dapat dihapus karena masih digunakan oleh karyawan.',
            ], 409);
        }

        $position->delete();

        return response()->json([
            'success' => true,
            'message' => 'Jabatan berhasil dihapus.',
        ], 200);
    }
}
