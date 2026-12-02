<?php

namespace App\Http\Controllers;

use App\Models\ScanProfile;
use Inertia\Inertia;

class ScanProfileController extends Controller
{
    public function index()
    {
        $scanProfiles = ScanProfile::all();

        return Inertia::render('ScanProfiles/Index', [
            'scanProfiles' => $scanProfiles
        ]);
    }
}