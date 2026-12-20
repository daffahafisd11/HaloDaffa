<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certificate;
use App\Services\MediaService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CertificateController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Certificates', [
            'certificates' => Certificate::query()->orderBy('sort_order')->get(),
        ]);
    }

    public function store(Request $request, MediaService $media): RedirectResponse
    {
        $validated = $request->validate([
            'title_id' => ['required', 'string', 'max:180'],
            'title_en' => ['required', 'string', 'max:180'],
            'issuer' => ['required', 'string', 'max:140'],
            'issued_at' => ['nullable', 'date'],
            'credential_id' => ['nullable', 'string', 'max:140'],
            'credential_url' => ['nullable', 'url:http,https', 'max:255'],
            'category' => ['required', 'string', 'max:80'],
            'description_id' => ['nullable', 'string', 'max:1500'],
            'description_en' => ['nullable', 'string', 'max:1500'],
            'sort_order' => ['integer', 'min:0'],
            'is_published' => ['boolean'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('image_file')) {
            $validated['image_path'] = $media->storeImage($request->file('image_file'), 'certificates');
        }
        unset($validated['image_file']);

        Certificate::create($validated);

        return back()->with('success', 'Sertifikat berhasil ditambahkan.');
    }

    public function update(Request $request, Certificate $certificate, MediaService $media): RedirectResponse
    {
        $validated = $request->validate([
            'title_id' => ['required', 'string', 'max:180'],
            'title_en' => ['required', 'string', 'max:180'],
            'issuer' => ['required', 'string', 'max:140'],
            'issued_at' => ['nullable', 'date'],
            'credential_id' => ['nullable', 'string', 'max:140'],
            'credential_url' => ['nullable', 'url:http,https', 'max:255'],
            'category' => ['required', 'string', 'max:80'],
            'description_id' => ['nullable', 'string', 'max:1500'],
            'description_en' => ['nullable', 'string', 'max:1500'],
            'sort_order' => ['integer', 'min:0'],
            'is_published' => ['boolean'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('image_file')) {
            $media->deleteManagedImage($certificate->image_path);
            $validated['image_path'] = $media->storeImage($request->file('image_file'), 'certificates');
        }
        unset($validated['image_file']);

        $certificate->update($validated);

        return back()->with('success', 'Sertifikat berhasil diperbarui.');
    }

    public function destroy(Certificate $certificate, MediaService $media): RedirectResponse
    {
        $media->deleteManagedImage($certificate->image_path);
        $certificate->delete();

        return back()->with('success', 'Sertifikat berhasil dihapus.');
    }
}
