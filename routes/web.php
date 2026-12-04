
<?php

use App\Http\Controllers\GlobalController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\ScanJobController;
use App\Http\Controllers\ScanProfileController;
use App\Http\Controllers\TargetController;
use App\Http\Controllers\VulnerabilityController;
use App\Http\Controllers\VulnerabilityReviewController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use Illuminate\Support\Facades\Route;

// Guest: hanya untuk pengguna yang belum login
Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'show'])->name('login');
    Route::post('/login', [LoginController::class, 'authenticate'])->middleware('throttle:5,1');

    Route::get('/register', [RegisterController::class, 'show'])->name('register');
    Route::post('/register', [RegisterController::class, 'store'])->middleware('throttle:5,1');
});

// Auth: hanya untuk pengguna yang sudah login
Route::middleware('auth')->group(function () {

    Route::post('/logout', [LoginController::class, 'logout'])->name('logout');

    Route::get('/', [GlobalController::class, 'index'])->name('home');
    Route::get('/management', [TargetController::class, 'index'])->name('management');
    Route::get('/scan', [ScanJobController::class, 'index'])->name('scan');
    Route::get('/vulnerability', [VulnerabilityController::class, 'index'])->name('vulnerability');
    Route::get('/report', [ReportController::class, 'index'])->name('report');

    Route::get('/targets', [TargetController::class, 'index'])->name('targets.index');
    Route::post('/targets', [TargetController::class, 'store'])->name('targets.store');
    Route::patch('/targets/{target}/verify', [TargetController::class, 'verify'])->name('targets.verify');
    Route::delete('/targets/{target}', [TargetController::class, 'destroy'])->name('targets.destroy');

    Route::get('/scan-profiles', [ScanProfileController::class, 'index'])->name('scan-profiles.index');

    Route::get('/scan-jobs', [ScanJobController::class, 'index'])->name('scan-jobs.index');
    Route::post('/scan-jobs', [ScanJobController::class, 'store'])->name('scan-jobs.store');
    Route::patch('/scan-jobs/{scanJob}/status', [ScanJobController::class, 'updateStatus'])->name('scan-jobs.update-status');

    Route::get('/vulnerabilities', [VulnerabilityController::class, 'index'])->name('vulnerabilities.index');

    Route::get('/vulnerability-reviews', [VulnerabilityReviewController::class, 'index'])->name('vulnerability-reviews.index');
    Route::post('/vulnerability-reviews', [VulnerabilityReviewController::class, 'store'])->name('vulnerability-reviews.store');

    Route::get('/reports', [ReportController::class, 'index'])->name('reports.index');
});
