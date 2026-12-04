<?php

namespace App\Http\Middleware;

use Closure;
use GrahamCampbell\ResultType\Success;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(
        Request $request,
        Closure $next,
        string ...$roles
    ): Response {

        $user = $request->user();
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated',
            ], 401);
        }

        $hasRole = $user->roles()
            ->whereIn('slug', $roles)
            ->where('is_active', true)
            ->exists();

        if (!$hasRole) {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak memiliki Akses ke fitur ini',
            ], 403);
        }

        return $next($request);
    }
}
