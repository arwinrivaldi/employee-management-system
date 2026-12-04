<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\WorkLocation;
use GrahamCampbell\ResultType\Success;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\Test\Constraint\ResponseFormatSame;

class WorkLocationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // Get Menampilkan seluruh likasi kerja
        $perPage = min(max($request->integer('per_page', 15), 1), 100);

        $locations = WorkLocation::query()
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
            'message' => 'Data Lokasi Kerja berhasil diambil.',
            'data' => $locations,
        ], 200);
    }

    // Menambahkan Lokasi Kerja
    public function store(Request $request)
    {
        //POST : Menambahkan lokasi kerja
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:50', 'unique:work_locations,code'],
            'name' => ['required', 'string', 'max:50'],
            'address' => ['required', 'string'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
            'radius_meters' => ['required', 'integer', 'min:1', 'max:10000'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $locations = WorkLocation::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Data Lokasi Kerja telah ditambahkan.',
            'data' => $locations,
        ], 201);
    }

    // GET: Detail Lokasi Kerja
    public function show(WorkLocation $workLocation)
    {
        return response()->json([
            'success' => true,
            'message' => "Detail Lokasi kerja berhasil di ambil.",
            'data' => $workLocation->loadCount('karyawans'),
        ], 200);
    }

    // PUT/PATCH: Memperbarui lokasi kerja
    public function update(Request $request, WorkLocation $workLocation)
    {
        $validated = $request->validate([
            'code' => [
                'required',
                'string',
                'max:50',
                Rule::unique('work_locations', 'code')->ignore($workLocation->id),
            ],
            'name' => ['required', 'string', 'max:50'],
            'address' => ['required', 'string'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
            'radius_meters' => ['required', 'integer', 'min:1', 'max:10000'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $workLocation->update($validated);

        return response()->json([
            'success' => true,
            'massage' => 'Lokasi kerja berhasil diperbarui.',
            'data' => $workLocation->fresh(),
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(WorkLocation $workLocation)
    {
        if ($workLocation->karyawans()->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Lokasi Kerja tidak dapat dihapus karna masih digunakan oleh karyawan.',
            ], 400);
        }

        $workLocation->delete();

        return response()->json([
            'success' => true,
            'message' => 'Lokasi Kerja berhasil dihapus.',
        ], 200);
    }
}
