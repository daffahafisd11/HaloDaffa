<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MessageController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->string('status')->toString();

        $query = ContactMessage::query()->latest();
        if (in_array($status, ['unread', 'read', 'archived'], true)) {
            $query->where('status', $status);
        }

        return Inertia::render('Admin/Messages', [
            'messages' => $query->paginate(20)->withQueryString(),
            'filterStatus' => $status,
        ]);
    }

    public function updateStatus(Request $request, ContactMessage $message): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:unread,read,archived'],
        ]);

        $message->update([
            'status' => $validated['status'],
            'read_at' => $validated['status'] === 'read' ? ($message->read_at ?? now()) : ($validated['status'] === 'unread' ? null : $message->read_at),
        ]);

        return back()->with('success', 'Status pesan diperbarui.');
    }

    public function destroy(ContactMessage $message): RedirectResponse
    {
        $message->delete();

        return back()->with('success', 'Pesan berhasil dihapus.');
    }
}
