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
        Schema::create('attendances', function (Blueprint $table) {
            $table->id();

            // Relasi Karyawan
            $table->foreignId('karyawan_id')
                ->constrained('karyawans')
                ->cascadeOnDelete();

            // Relasi lokasi kantor
            $table->foreignId('work_location_id')
                ->nullable()
                ->constrained('work_locations')
                ->nullOnDelete();

            // Tanggal dan Waktu absensi
            $table->date('attendance_date');
            $table->timestamp('check_in')->nullable();
            $table->timestamp('check_out')->nullable();

            // Koordinat GPS saat Check-in
            $table->decimal('check_in_latitude', 10, 7)->nullable();
            $table->decimal('check_in_longitude', 10, 7)->nullable();

            // Koordinat GPS saat Check-out
            $table->decimal('check_out_latitude', 10, 7)->nullable();
            $table->decimal('check_out_longitude', 10, 7)->nullable();

            // Metode dan jenis pekerjaan
            $table->string('work_type')->default('office');
            $table->string('attendance_method')->nullable();

            // Status Kehadiran
            $table->string('status')->default('present');

            $table->text('notes')->nullable();

            $table->timestamps();

            // Satu Catatan absensi per karyawan perharinya
            $table->unique(
                ['karyawan_id', 'attendance_date'],
                'attendance_employee_date_unique'
            );
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('attendances');
    }
};
