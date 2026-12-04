<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Kolom ini juga ditambahkan oleh migration 2026_12_01_191508.
     * Dibuat idempotent supaya tidak terjadi duplicate column.
     */
    public function up(): void
    {
        Schema::table('attendance_qr_codes', function (Blueprint $table) {
            if (!Schema::hasColumn('attendance_qr_codes', 'valid_from')) {
                $table->timestamp('valid_from')->nullable();
            }

            if (!Schema::hasColumn('attendance_qr_codes', 'created_by')) {
                $table->foreignId('created_by')
                    ->nullable()
                    ->constrained('users')
                    ->nullOnDelete();
            }
        });
    }

    /**
     * Kolom dihapus oleh rollback migration 2026_12_01_191508.
     */
    public function down(): void
    {
        //
    }
};
