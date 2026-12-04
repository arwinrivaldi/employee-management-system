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
        Schema::create('overtime_requests', function (Blueprint $table) {
            $table->id();

            // Karyawan yang mengajukan
            $table->foreignId('karyawan_id')
                ->constrained('karyawans')
                ->cascadeOnDelete();

            // Jadwal lembur
            $table->date('overtime_date');
            $table->time('start_time');
            $table->time('end_time');

            // Durasi Lembur
            $table->decimal('total_hours', 5, 2)->nullable();

            // Alasan pengajuan
            $table->text('reason');

            // Status pengajuan
            $table->string('status')->default('pending');

            // Informasi pemeriksa
            $table->foreignId('reviewed_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamp('submitted_at')->nullable();
            $table->timestamp('reviewed_at')->nullable();
            $table->text('review_notes')->nullable();

            $table->timestamps();

            $table->index(['karyawan_id', 'status']);
            $table->index(['overtime_date']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('overtime_requests');
    }
};
