<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class CreateAdminUser extends Command
{
    protected $signature = 'halodaffa:create-admin
                            {--name= : Admin display name}
                            {--email= : Admin email address}
                            {--password= : Admin password (minimum 12 characters recommended)}';

    protected $description = 'Create or promote an administrator account for HaloDaffa Admin Dashboard';

    public function handle(): int
    {
        $name = $this->option('name') ?: $this->ask('Admin Name', 'Daffa Hafisd Prabowo');
        $email = $this->option('email') ?: $this->ask('Admin Email');
        $password = $this->option('password') ?: $this->secret('Admin Password (min 10 chars)');

        $validator = Validator::make(
            ['name' => $name, 'email' => $email, 'password' => $password],
            [
                'name' => ['required', 'string', 'min:2', 'max:120'],
                'email' => ['required', 'email', 'max:160'],
                'password' => ['required', 'string', 'min:10'],
            ]
        );

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $error) {
                $this->error($error);
            }
            return self::FAILURE;
        }

        $user = User::updateOrCreate(
            ['email' => $email],
            [
                'name' => $name,
                'password' => Hash::make($password),
                'is_admin' => true,
                'email_verified_at' => now(),
            ]
        );

        $this->info("Admin account ready for {$user->email} (ID: {$user->id}).");
        return self::SUCCESS;
    }
}
