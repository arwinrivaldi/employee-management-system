<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\KaryawanController;
use App\Http\Controllers\Api\DepartmentController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PositionController;
use App\Http\Controllers\Api\WorkLocationController;
use App\Http\Controllers\Api\WorkShiftController;
use App\Http\Controllers\Api\AttendanceQrCodeController;
use App\Http\Controllers\Api\UserController;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

// Public Routes
Route::post('auth/login', [AuthController::class, 'login']);


// PROTECTED ROUTES
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);


    // Read Only All Menu : Super Admin, Admin, HR, Supervisor
    Route::middleware('role:super-admin,admin,hr,supervisor')->group(function () {
        Route::apiResource('positions', PositionController::class)
            ->only(['index', 'show']);
        Route::apiResource('departments', DepartmentController::class)
            ->only(['index', 'show']);
        Route::apiResource('work-locations', WorkLocationController::class)
            ->only(['index', 'show']);
        Route::apiResource('work-shifts', WorkShiftController::class)
            ->only(['index', 'show']);
    });

    // Khusus Super Admin, Admin, HR FULL CRUD All Menu
    Route::middleware('role:super-admin,admin,hr')->group(function () {
        Route::apiResource('users', UserController::class);
        Route::apiResource('karyawan', KaryawanController::class);
        Route::apiResource('departments', DepartmentController::class)
            ->except(['index', 'show']);
        Route::apiResource('positions', PositionController::class)
            ->except(['index', 'show']);
        Route::apiResource('work-locations', WorkLocationController::class)
            ->except('index', 'show');
        Route::apiResource('work-shifts', WorkShiftController::class)
            ->except(['index', 'show']);
    });

    // Khusus Admin dan HR untuk Generate QR Code
    Route::middleware('role:super-admin,admin,hr')->group(function () {
        Route::post(
            '/attendance-qr/generate',
            [AttendanceQrCodeController::class, 'generate']
        );

        Route::get(
            '/attendance-qr/active/{locationId}',
            [AttendanceQrCodeController::class, 'active']
        )->whereNumber('locationId');
    });

    // Dynamic QR Code - Karyawan yang sudah Login
    Route::post(
        'attendance-qr/validate',
        [AttendanceQrCodeController::class, 'validateQr']
    );


    // Authenticated User
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
});
