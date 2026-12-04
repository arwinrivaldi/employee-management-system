<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = [
            [
                'name' => 'Super Admin',
                'slug' => 'super-admin',
                'description' => 'Memiliki seluruh akses sistem EMS.',
                'is_active' => true,
            ],
            [
                'name' => 'Admin',
                'slug' => 'admin',
                'description' => 'Mengelola master data dan karyawan.',
                'is_active' => true,
            ],
            [
                'name' => 'HR',
                'slug' => 'hr',
                'description' => 'Mengelola absensi dan pengajuan karyawan.',
                'is_active' => true,
            ],
            [
                'name' => 'Supervisor',
                'slug' => 'supervisor',
                'description' => 'Melakukan persetujuan pengajuan tim.',
                'is_active' => true,
            ],
            [
                'name' => 'Employee',
                'slug' => 'employee',
                'description' => 'Mengakses absensi dan pengajuan pribadi.',
                'is_active' => true,
            ],
        ];

        foreach ($roles as $role) {
            Role::updateOrCreate(
                [
                    'slug' => $role['slug']
                ],
                $role
            );
        }
    }
}
