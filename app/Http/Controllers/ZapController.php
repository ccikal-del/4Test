<?php

namespace App\Http\Controllers;

use App\Models\Target;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ZapController extends Controller
{
    public function checkVersion()
    {
        $zapUrl = env('ZAP_URL');
        $apiKey = env('ZAP_API_KEY');

        try {
            $response = Http::get("{$zapUrl}/JSON/core/view/version/", [
                'apikey' => $apiKey,
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Gagal terhubung ke ZAP',
            ], 500);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function addTask(Request $request)
    {
        $targetUrl = (string) $request->input('url');

        // Scan hanya boleh untuk target yang sudah di-approve admin approver.
        $isVerified = Target::query()
            ->where('target_url', $targetUrl)
            ->where('is_verified', true)
            ->exists();

        if (! $isVerified) {
            return response()->json([
                'success' => false,
                'message' => 'Target belum di-approve oleh admin approver.',
            ], 403);
        }

        $zapUrl = env('ZAP_URL');
        $apiKey = env('ZAP_API_KEY');

        try {
            $response = Http::get("{$zapUrl}/JSON/spider/action/scan/", [
                'apikey' => $apiKey,
                'url' => $request->url,
                'recurse' => 'true',
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Gagal terhubung ke ZAP',
                'zap_error' => $response->json(),
            ], $response->status());

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function scanOWASP(Request $request)
    {
        $zapUrl = env('ZAP_URL');
        $apiKey = env('ZAP_API_KEY');

        try {
            $response = Http::get("{$zapUrl}/JSON/core/view/alerts/", [
                'apikey' => $apiKey,
                'baseurl' => $request->url,
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Gagal terhubung ke ZAP',
                'zap_error' => $response->json(),
            ], $response->status());

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function scanOWASPShort(Request $request)
    {
        $zapUrl = env('ZAP_URL');
        $apiKey = env('ZAP_API_KEY');

        try {
            $response = Http::get("{$zapUrl}/JSON/alert/view/alertsSummary/", [
                'apikey' => $apiKey,
                'baseurl' => $request->url,
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Gagal terhubung ke ZAP',
                'zap_error' => $response->json(),
            ], $response->status());

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function progressCheck(Request $request) {
        $zapUrl = env('ZAP_URL');
        $apiKey = env('ZAP_API_KEY');

        try {
            $response = Http::get("{$zapUrl}/JSON/spider/view/status/", [
                'apikey' => $apiKey,
                'scanid' => $request->scanid,
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Gagal terhubung ke ZAP',
                'zap_error' => $response->json(),
            ], $response->status());

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function scanOWASPByRisk(Request $request) {
        $zapUrl = env('ZAP_URL');
        $apiKey = env('ZAP_API_KEY');

        try {
            $response = Http::get("{$zapUrl}/JSON/core/view/alerts/", [
                'apikey' => $apiKey,
                'url' => $request->url,
                'riskId' => $request->riskId,
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Gagal terhubung ke ZAP',
                'zap_error' => $response->json(),
            ], $response->status());

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function scanOWASPRateLimit(Request $request) {
        $zapUrl = env('ZAP_URL');
        $apiKey = env('ZAP_API_KEY');

        try {
            $response = Http::get("{$zapUrl}/JSON/core/view/alerts/", [
                'apikey' => $apiKey,
                'url' => $request->url,
                'start' => $request->start,
                'count' => $request->count
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Gagal terhubung ke ZAP',
                'zap_error' => $response->json(),
            ], $response->status());

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function scanOWASPNetworkThrottle(Request $request) {
        $zapUrl = env('ZAP_URL');
        $apiKey = env('ZAP_API_KEY');

        try {
            $response = Http::get("{$zapUrl}/JSON/ascan/action/setOptionDelayInMs/", [
                'apikey' => $apiKey,
                'Integer' => $request->integer,
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Gagal terhubung ke ZAP',
                'zap_error' => $response->json(),
            ], $response->status());

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }
}
