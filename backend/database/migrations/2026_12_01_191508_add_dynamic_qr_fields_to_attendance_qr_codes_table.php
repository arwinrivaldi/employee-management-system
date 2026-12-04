<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Menambahkan kolom Dynamic QR (valid_from, created_by).
     *
     * Migration 2026_12_01_192144 menambahkan kolom yang sama, jadi kedua
     * migration dibuat idempotent agar `migrate:fresh` tidak gagal karena
     * duplicate column dan database yang sudah ter-migrate tetap aman.
     */
    public function up(): void
    {
        Schema::table('attendance_qr_codes', function (Blueprint $table) {
            // Waktu mulai berlakunya QR Code
            if (!Schema::hasColumn('attendance_qr_codes', 'valid_from')) {
                $table->timestamp('valid_from')->nullable();
            }

            // User Admin/HR yang membuat QR Code
            if (!Schema::hasColumn('attendance_qr_codes', 'created_by')) {
                $table->foreignId('created_by')
                    ->nullable()
                    ->constrained('users')
                    ->nullOnDelete();
            }
        });
    }

    public function down(): void
    {
        if (Schema::hasColumn('attendance_qr_codes', 'created_by')) {
            Schema::table('attendance_qr_codes', function (Blueprint $table) {
                $table->dropForeign(['created_by']);
                $table->dropColumn('created_by');
            });
        }

        if (Schema::hasColumn('attendance_qr_codes', 'valid_from')) {
            Schema::table('attendance_qr_codes', function (Blueprint $table) {
                $table->dropColumn('valid_from');
            });
        }
    }
};
