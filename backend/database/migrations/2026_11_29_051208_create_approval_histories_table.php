<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('approval_histories', function (Blueprint $table) {
            $table->id();

            // Relasi polymorphic ke berbagai jenis pengajuan
            $table->morphs('approvable');

            // User yang melakukan approval
            $table->foreignId('reviewed_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            // Keputusan approval
            $table->string('action');
            // approved atau rejected

            $table->string('previous_status')->nullable();
            $table->string('new_status');

            // Catatan pemeriksa
            $table->text('notes')->nullable();

            $table->timestamps();

            $table->index(['reviewed_by', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('approval_histories');
    }
};
