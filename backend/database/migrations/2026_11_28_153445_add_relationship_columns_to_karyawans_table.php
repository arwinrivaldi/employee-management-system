<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('karyawans', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')->nullable();
            $table->unsignedBigInteger('department_id')->nullable();
            $table->unsignedBigInteger('position_id')->nullable();
            $table->unsignedBigInteger('work_shift_id')->nullable();
            $table->unsignedBigInteger('work_location_id')->nullable();

            $table->foreign('user_id')
                ->references('id')->on('users')
                ->nullOnDelete();

            $table->foreign('department_id')
                ->references('id')->on('departements')
                ->nullOnDelete();

            $table->foreign('position_id')
                ->references('id')->on('positions')
                ->nullOnDelete();

            $table->foreign('work_shift_id')
                ->references('id')->on('work_shifts')
                ->nullOnDelete();

            $table->foreign('work_location_id')
                ->references('id')->on('work_locations')
                ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('karyawans', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropForeign(['department_id']);
            $table->dropForeign(['position_id']);
            $table->dropForeign(['work_shift_id']);
            $table->dropForeign(['work_location_id']);

            $table->dropColumn([
                'user_id',
                'department_id',
                'position_id',
                'work_shift_id',
                'work_location_id',
            ]);
        });
    }
};
