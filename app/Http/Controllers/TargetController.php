<?php

namespace App\Http\Controllers;

use App\Models\Target;
use Inertia\Inertia;

class TargetController extends Controller
{
    public function index()
    {
        $targets = Target::all();

        return Inertia::render('Targets/Index', [
            'targets' => $targets
        ]);
    }
}