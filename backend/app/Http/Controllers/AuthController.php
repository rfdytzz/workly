<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login (Request $request) {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        if (!Auth::attempt($credentials)) {
            return response()->json([
                'success' => false,
                'message' => 'Incorrect Email or Password'
            ], 401);
        }

        $user = Auth::user();
        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login success',
            'user' => $user,
            'token' => $token
        ]);
    }

    public function logout (Request $request) {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logout success'
        ]);
    }

    public function registerEmployer (Request $request) {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email',
            'password' => 'required|confirmed'
        ]);

        $alredy = User::where('email', $request->email)->exists();
        if ($alredy) {
            return response()->json([
                'success' => true,
                'message' => 'Email has been taken'
            ], 422);
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => $request->password,
            'role' => 'employer'
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Your employer account has been successfully added',
            'user' => $user
        ]);
    }

    public function registerJobSeeker (Request $request) {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email',
            'password' => 'required|confirmed'
        ]);

        $alredy = User::where('email', $request->email)->exists();
        if ($alredy) {
            return response()->json([
                'success' => true,
                'message' => 'Email has been taken'
            ], 422);
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => $request->password,
            'role' => 'job_seeker'
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Your Job Seeker account has been successfully added',
            'user' => $user
        ]);
    }
}
