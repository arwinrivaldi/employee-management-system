<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AttendanceQrCode;
use App\Models\WorkLocation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use League\Uri\Contracts\AuthorityInterface;
use PhpParser\Node\AttributeGroup;

class AttendanceQrCodeController extends Controller
{
    // Generate Dynamic QR Code
    // Hanya Admin dan HR boleh melihat QR

    public function generate(Request $request)
    {
        $validated = $request->validate([
            'work_location_id' => [
                'required',
                'integer',
                'exists:work_locations,id',
            ],
        ]);

        $rawToken = bin2hex(random_bytes(32));

        $startTime = now();
        $expiryTime = $startTime->copy()->addSeconds(60);

        $qrCode = DB::transaction(function () use (
            $validated,
            $rawToken,
            $startTime,
            $expiryTime
        ) {
            // Nonaktifkan QR sebelumnya pada lokasi yang sama
            AttendanceQrCode::where(
                'work_location_id',
                $validated['work_location_id']
            )
                ->where('is_active', true)
                ->lockForUpdate()
                ->get()
                ->each(function ($qr) {
                    $qr->update(['is_active' => false]);
                });

            return AttendanceQrCode::create([
                'work_location_id' => $validated['work_location_id'],
                'token' => hash('sha256', $rawToken),
                'valid_from' => $startTime,
                'expires_at' => $expiryTime,
                'is_active' => true,
                'created_by' => auth()->id(),
            ]);
        });

        return response()->json([
            'success' => true,
            'message' => 'Dynamic QR Code berhasil dibuat.',
            'data' => [
                'id' => $qrCode->id,
                'work_location_id' => $qrCode->work_location_id,
                'qr_token' => $rawToken,
                'valid_from' => $qrCode->valid_from?->toISOString(),
                'expires_at' => $qrCode->expires_at?->toISOString(),
                'expires_in' => 80,
            ],
        ], 201);
    }

    /**
     * Melihat status QR aktif pada lokasi tertentu.
     * Token asli tidak bisa ditampilkan kembali karena hanya hash
     * yang disimpan di database.
     */
    public function active($locationId)
    {
        $qrCode = AttendanceQrCode::where(
            'work_location_id',
            $locationId
        )
            ->where('is_active', true)
            ->where('expires_at', '>', now())
            ->latest('id')
            ->first();

        if (!$qrCode || !$qrCode->isValid()) {
            return response()->json([
                'success' => false,
                'message' => 'Tidak ada QR Code aktif untuk lokasi saat ini.'

            ], 400);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'id' => $qrCode->id,
                'work_location_id' => $qrCode->work_location_id,
                'valid_from' => $qrCode->valid_from,
                'expires_at' => $qrCode->expires_at,
                'is_active' => $qrCode->is_active,
            ],
        ]);
    }

    // Validasi Token hasil scan karyawan
    public function validateQr(Request $request)
    {

        $validated = $request->validate([
            'qr_token' => ['required', 'string', 'size:64'],
        ]);

        $tokenHash = hash('sha256', $validated['qr_token']);

        $qrCode = AttendanceQrCode::with('workLocation')
            ->where('token', $tokenHash)
            ->where('is_active', true)
            ->first();

        if (!$qrCode || !$qrCode->isValid()) {
            return response()->json([
                'success' => false,
                'message' => 'QR Code tidak valid atau sudah kadaluarsa.',
            ], 422);
        }

        if (!$qrCode->isValid()) {
            if ($qrCode->expires_at && now()->greaterThanOrEqualTo($qrCode->expires_at)) {
                $qrCode->update(['is_active' => false]);
            }

            return response()->json([
                'success' => false,
                'message' => 'QR Code sudah kadaluarsa, Silahkan generate QR baru.',
            ], 410);
        }

        return response()->json([
            'success' => true,
            'message' => 'QR Code Berhasil divalidasi.',
            'data' => [
                'qr_id' => $qrCode->id,
                'work_location_id' => $qrCode->work_location_id,
                'work_location' => $qrCode->workLocation->name,
                'valid_from' => $qrCode->valid_from,
                'expires_at' => $qrCode->expires_at,
            ],
        ]);
    }
}
