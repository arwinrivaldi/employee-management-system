<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Testing\Fluent\Concerns\Has;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    // Login
    public function login(Request $request)
    {

        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::where('email', $credentials['email'])->first();

        if (!$user || !Hash::check($credentials['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau Password tidak Sesuai'],
            ]);
        }

        // Membuat Token Sanctum
        $token = $user->createToken('ems-auth-token')->plainTextToken;

        $user->load(['karyawan', 'roles']);

        return response()->json([
            'success' => true,
            'message' => 'Login Berhasil',
            'token' => $token,
            'token_type' => 'Bearer',
            'user' => $user,

        ], 200);
    }

    // LOGOUT
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logout Berhasil',
        ], 200);
    }

    // PROFILE / USER LOGIN
    public function me(Request $request)
    {
        $user = $request->user()->load(['karyawan', 'roles']);

        return response()->json([
            'success' => true,
            'massage' => 'Data Profile berhasil diambil',
            'user' => $user,
        ], 200);
    }
}
