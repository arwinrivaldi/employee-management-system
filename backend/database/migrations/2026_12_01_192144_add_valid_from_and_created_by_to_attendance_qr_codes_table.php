<?php

use GuzzleHttp\Promise\Create;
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
        Schema::table('attendance_qr_codes', function (Blueprint $table) {
            // Waktu mulai berlakunya QRCode
            $table->timestamp('valid_from')->nullable();

            // User Admin/HR yang membuat Code
            $table->foreignId('created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('attendance_qr_codes', function (Blueprint $table) {

            $table->dropForeign((['create_by']));
            $table->dropColumn([
                'is_active',
                'created_by'
            ]);
        });
    }
};
