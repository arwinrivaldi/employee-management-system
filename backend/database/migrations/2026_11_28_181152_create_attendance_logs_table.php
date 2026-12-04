<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('attendance_logs', function (Blueprint $table) {
            $table->id();

            // Relasi ke data Absensi
            $table->foreignId('attendance_id')
                ->nullable()
                ->constrained('attendances')
                ->nullOnDelete();

            // Relasi ke Karyawan
            $table->foreignId('karyawan_id')
                ->constrained('karyawans')
                ->cascadeOnDelete();

            // Aktivitas Absensi
            $table->string('activity');
            $table->text('description')->nullable();

            // Informasi Lokasi
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();

            // Informasi Perangkat
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();

            // Informasi Tambahan
            $table->jsonb('metadata')->nullable();

            $table->timestamps();

            $table->index(['karyawan_id', 'created_at']);
            $table->index(['attendance_id', 'activity']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('attendance_logs');
    }
};
