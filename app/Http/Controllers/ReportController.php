<?php

namespace App\Http\Controllers;

use App\Models\Report;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function index()
    {
        $reports = Report::all();

        return Inertia::render('Reports/Index', [
            'reports' => $reports
        ]);
    }
}