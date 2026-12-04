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
        Schema::create('leave_request', function (Blueprint $table) {
            $table->id();

            // Karyawab yang mengajukan
            $table->foreignId('karyawan_id')
                ->constrained('karyawans')
                ->cascadeOnDelete();

            // Jenis Pengajuan
            $table->string('request_type');
            // Leave, Permission, Sick

            // Periode Pengajuan
            $table->date('start_date');
            $table->date('end_date');
            $table->decimal('total_days', 5, 2);

            // Keterangan dan dokumen
            $table->text('reason');
            $table->string('attachment_path')->nullable();

            // Status Pengajuan
            $table->string('status')->default('pending');
            // Pending, Approved, Rejected, Cancelled

            // Informasi Pengajuan 
            $table->timestamp('submitted_at')->nullable();

            // Informasi Pemeriksa
            $table->foreignId('reviewed_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamp('reviewed_at')->nullable();
            $table->text('review_notes')->nullable();

            $table->timestamps();

            $table->index(['karyawan_id', 'status']);
            $table->index(['start_date', 'end_date']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('leave_request');
    }
};
