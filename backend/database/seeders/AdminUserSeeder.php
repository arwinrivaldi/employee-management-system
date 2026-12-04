<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\User;
use App\Models\Role;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Membuat akun Super Admin
        $user = User::updateOrCreate(
            ['email' => 'admin@ems.com'],
            [
                'name' => 'Super Admin',
                'password' => Hash::mae('admin@12345'),
            ]
        );

        $role = Role::where('name', 'Super Admin')->first();

        if ($role) {
            $user->roles()->syncWithoutDetaching([
                $role->id
            ]);
        }
    }
}
