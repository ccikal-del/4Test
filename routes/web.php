<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TargetController;
use App\Http\Controllers\ScanProfileController;
use App\Http\Controllers\ScanJobController;
use App\Http\Controllers\VulnerabilityController;
use App\Http\Controllers\VulnerabilityReviewController;
use App\Http\Controllers\ReportController;

Route::inertia('/', 'Admin/GlobalPage')->name('home');
Route::inertia('/management', 'Admin/ManagementPage')->name('management');
Route::inertia('/scan', 'Admin/ScanPage')->name('scan');
Route::inertia('/vulnerability', 'Admin/VulnerabilityPage')->name('vulnerability');
Route::inertia('/report', 'Admin/ReportPage')->name('report');

Route::get('/targets', [TargetController::class, 'index'])->name('targets.index');
Route::get('/scan-profiles', [ScanProfileController::class, 'index'])->name('scan-profiles.index');
Route::get('/scan-jobs', [ScanJobController::class, 'index'])->name('scan-jobs.index');
Route::get('/vulnerabilities', [VulnerabilityController::class, 'index'])->name('vulnerabilities.index');
Route::get('/vulnerability-reviews', [VulnerabilityReviewController::class, 'index'])->name('vulnerability-reviews.index');
Route::get('/reports', [ReportController::class, 'index'])->name('reports.index');
