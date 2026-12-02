<?php

namespace App\Http\Controllers;

use Inertia\Response;

class ScanProfileController extends Controller
{
    public function index(ScanJobController $scanJobController): Response
    {
        return $scanJobController->index();
    }
}
