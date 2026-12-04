<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AttendanceQrCode;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AttendanceQrCodeController extends Controller
{
    /**
     * Generate Dynamic QR Code untuk satu lokasi kerja.
     * Hanya Super Admin, Admin, dan HR (lihat routes/api.php).
     *
     * - Raw token hanya dikirim sekali di response ini (FR-QR-03).
     * - Database hanya menyimpan hash SHA-256.
     * - QR berlaku AttendanceQrCode::TTL_SECONDS detik dari waktu server (FR-QR-02).
     * - QR aktif sebelumnya di lokasi yang sama dinonaktifkan (FR-QR-04).
     */
    public function generate(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'work_location_id' => [
                'required',
                'integer',
                'exists:work_locations,id',
            ],
        ]);

        $rawToken = bin2hex(random_bytes(32));

        // Dibulatkan ke detik agar nilai di response sama persis dengan
        // nilai yang tersimpan di kolom timestamp.
        $validFrom = now()->startOfSecond();
        $expiresAt = $validFrom->copy()->addSeconds(AttendanceQrCode::TTL_SECONDS);

        $qrCode = DB::transaction(function () use ($validated, $rawToken, $validFrom, $expiresAt, $request) {
            // Kunci lalu nonaktifkan QR aktif sebelumnya pada lokasi yang sama.
            AttendanceQrCode::where('work_location_id', $validated['work_location_id'])
                ->where('is_active', true)
                ->lockForUpdate()
                ->update(['is_active' => false]);

            $qrCode = new AttendanceQrCode();
            $qrCode->work_location_id = $validated['work_location_id'];
            $qrCode->token = AttendanceQrCode::hashToken($rawToken);
            $qrCode->valid_from = $validFrom;
            $qrCode->expires_at = $expiresAt;
            $qrCode->is_active = true;
            $qrCode->created_by = $request->user()?->id;
            $qrCode->save();

            return $qrCode->refresh();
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
                'expires_in' => AttendanceQrCode::TTL_SECONDS,
            ],
        ], 201);
    }

    /**
     * Metadata QR aktif pada lokasi tertentu.
     * Raw token tidak bisa ditampilkan lagi karena hanya hash yang disimpan.
     */
    public function active(int $locationId): JsonResponse
    {
        $qrCode = AttendanceQrCode::where('work_location_id', $locationId)
            ->currentlyValid()
            ->latest('id')
            ->first();

        if (!$qrCode) {
            return response()->json([
                'success' => false,
                'message' => 'Tidak ada QR Code aktif untuk lokasi ini.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'id' => $qrCode->id,
                'work_location_id' => $qrCode->work_location_id,
                'valid_from' => $qrCode->valid_from?->toISOString(),
                'expires_at' => $qrCode->expires_at?->toISOString(),
                'expires_in' => $qrCode->secondsRemaining(),
                'is_active' => $qrCode->is_active,
                'created_by' => $qrCode->created_by,
            ],
        ]);
    }

    /**
     * Validasi token hasil scan karyawan (FR-QR-05, BR-06: waktu server).
     *
     * - Token tidak dikenal / nonaktif / belum berlaku -> 422
     * - Token lewat masa berlaku -> 410
     */
    public function validateQr(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'qr_token' => ['required', 'string', 'size:64'],
        ]);

        $now = now();

        $qrCode = AttendanceQrCode::with('workLocation')
            ->where('token', AttendanceQrCode::hashToken($validated['qr_token']))
            ->first();

        if (!$qrCode) {
            return $this->reject('QR Code tidak valid.', 422);
        }

        if ($qrCode->isExpired($now)) {
            if ($qrCode->is_active) {
                $qrCode->update(['is_active' => false]);
            }

            return $this->reject('QR Code sudah kedaluwarsa, silakan scan QR terbaru.', 410);
        }

        if (!$qrCode->is_active) {
            return $this->reject('QR Code sudah tidak aktif, silakan scan QR terbaru.', 422);
        }

        if ($qrCode->isNotYetValid($now)) {
            return $this->reject('QR Code belum berlaku.', 422);
        }

        return response()->json([
            'success' => true,
            'message' => 'QR Code berhasil divalidasi.',
            'data' => [
                'qr_id' => $qrCode->id,
                'work_location_id' => $qrCode->work_location_id,
                'work_location' => $qrCode->workLocation?->name,
                'valid_from' => $qrCode->valid_from?->toISOString(),
                'expires_at' => $qrCode->expires_at?->toISOString(),
                'expires_in' => $qrCode->secondsRemaining($now),
            ],
        ]);
    }

    private function reject(string $message, int $status): JsonResponse
    {
        return response()->json([
            'success' => false,
            'message' => $message,
        ], $status);
    }
}
