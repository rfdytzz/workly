<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Admin Workly',
            'email' => 'admin@workly.com',
            'password' => 'admin123',
            'role' => 'admin'
        ]);

        User::create([
            'name' => 'John Doe',
            'email' => 'john@workly.com',
            'password' => 'john123',
            'role' => 'employer'
        ]);

        User::create([
            'name' => 'Sam Taylor',
            'email' => 'sam@workly.com',
            'password' => 'taylor123',
            'role' => 'job_seeker'
        ]);
    }
}
