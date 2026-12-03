<?php

use App\Http\Controllers\ZapController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

Route::get('/addtask', [ZapController::class, 'addTask']);
Route::get('/scanowasp', [ZapController::class, 'scanOWASP']);
Route::get('/scanowasp/short', [ZapController::class, 'scanOWASPShort']);