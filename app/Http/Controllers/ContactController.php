<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequest;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;

class ContactController extends Controller
{
    public function store(StoreContactRequest $request): RedirectResponse|JsonResponse
    {
        $validated = $request->safe()->except(['website']);

        $record = ContactMessage::create([
            ...$validated,
            'status' => 'unread',
            'ip_address' => $request->ip(),
        ]);

        $msg = app()->getLocale() === 'en'
            ? 'Your message has been sent to Daffa Hafisd Prabowo.'
            : 'Pesan berhasil dikirim ke Daffa Hafisd Prabowo.';

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json([
                'status' => 'ok',
                'id' => $record->id,
                'message' => $msg,
            ], 201);
        }

        return back()->with('success', $msg);
    }
}
