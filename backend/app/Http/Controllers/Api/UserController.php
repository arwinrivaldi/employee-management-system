<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class UserController extends Controller
{
    // GET: Api User
    public function index(Request $request)
    {
        $users = User::with('roles')
            ->where($request->search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'ILIKE', "%{$search}%")
                        ->orWhere('email', 'ILIKE', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10);

        return response()->json([
            'success' => true,
            'message' => 'Data Users berhasil ditampilkan.',
            'data' => $users
        ]);
    }

    // POST api users
    public function store(Request $request) {
        $validated = $request->validated ([
'name' => ['required,',  'string', 'max:255'],
'email' => ['required', 'email', 'max:255', 'unique:users,email],


        ])
    }
}
