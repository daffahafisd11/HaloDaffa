<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ExperienceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Experience', [
            'experiences' => Experience::query()->orderBy('sort_order')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'position_id' => ['required', 'string', 'max:160'],
            'position_en' => ['required', 'string', 'max:160'],
            'organization' => ['required', 'string', 'max:160'],
            'start_date' => ['required', 'string', 'max:40'],
            'end_date' => ['nullable', 'string', 'max:40'],
            'is_current' => ['boolean'],
            'description_id' => ['required', 'string', 'max:2000'],
            'description_en' => ['required', 'string', 'max:2000'],
            'responsibilities_id' => ['nullable', 'array'],
            'responsibilities_en' => ['nullable', 'array'],
            'technologies' => ['nullable', 'array'],
            'sort_order' => ['integer', 'min:0'],
            'is_published' => ['boolean'],
        ]);

        Experience::create($validated);

        return back()->with('success', 'Pengalaman berhasil ditambahkan.');
    }

    public function update(Request $request, Experience $experience): RedirectResponse
    {
        $validated = $request->validate([
            'position_id' => ['required', 'string', 'max:160'],
            'position_en' => ['required', 'string', 'max:160'],
            'organization' => ['required', 'string', 'max:160'],
            'start_date' => ['required', 'string', 'max:40'],
            'end_date' => ['nullable', 'string', 'max:40'],
            'is_current' => ['boolean'],
            'description_id' => ['required', 'string', 'max:2000'],
            'description_en' => ['required', 'string', 'max:2000'],
            'responsibilities_id' => ['nullable', 'array'],
            'responsibilities_en' => ['nullable', 'array'],
            'technologies' => ['nullable', 'array'],
            'sort_order' => ['integer', 'min:0'],
            'is_published' => ['boolean'],
        ]);

        $experience->update($validated);

        return back()->with('success', 'Pengalaman berhasil diperbarui.');
    }

    public function destroy(Experience $experience): RedirectResponse
    {
        $experience->delete();

        return back()->with('success', 'Pengalaman berhasil dihapus.');
    }
}
