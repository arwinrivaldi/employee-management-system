<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('attendance_qr_codes', function (Blueprint $table) {
            $table->timestamp('valid_from')->nullable();

            $table->foreignId('created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('attendance_qr_codes', function (Blueprint $table) {
            $table->dropForeign(['created_by']);
            $table->dropColumn(['valid_from', 'created_by']);
        });
    }
};
