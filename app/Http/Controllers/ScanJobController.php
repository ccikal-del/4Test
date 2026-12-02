<?php

namespace App\Http\Controllers;

use App\Models\ScanJob;
use Inertia\Inertia;

class ScanJobController extends Controller
{
    public function index()
    {
        $scanJobs = ScanJob::all();

        return Inertia::render('ScanJobs/Index', [
            'scanJobs' => $scanJobs
        ]);
    }
}