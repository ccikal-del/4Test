<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'Admin/GlobalPage')->name('home');
Route::inertia('/management', 'Admin/ManagementPage')->name('management');
Route::inertia('/scan', 'Admin/ScanPage')->name('scan');
Route::inertia('/vulnerability', 'Admin/VulnerabilityPage')->name('vulnerability');
Route::inertia('/report', 'Admin/ReportPage')->name('report');

//kenapa error dah