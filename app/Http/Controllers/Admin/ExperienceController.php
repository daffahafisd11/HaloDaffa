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
        $validated = $this->validateExperience($request);

        Experience::create($validated);

        return back()->with('success', 'Pengalaman berhasil ditambahkan.');
    }

    public function update(Request $request, Experience $experience): RedirectResponse
    {
        $validated = $this->validateExperience($request);

        $experience->update($validated);

        return back()->with('success', 'Pengalaman berhasil diperbarui.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validateExperience(Request $request): array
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
            'responsibilities_id.*' => ['nullable', 'string', 'max:500'],
            'responsibilities_en' => ['nullable', 'array'],
            'responsibilities_en.*' => ['nullable', 'string', 'max:500'],
            'technologies' => ['nullable', 'array'],
            'technologies.*' => ['nullable', 'string', 'max:80'],
            'sort_order' => ['integer', 'min:0'],
            'is_published' => ['boolean'],
        ]);

        foreach (['responsibilities_id', 'responsibilities_en', 'technologies'] as $field) {
            $raw = $validated[$field] ?? [];
            $validated[$field] = array_values(array_filter(
                array_map(static fn ($v) => trim((string) $v), is_array($raw) ? $raw : []),
                static fn ($v) => $v !== ''
            ));
        }

        return $validated;
    }

    public function destroy(Experience $experience): RedirectResponse
    {
        $experience->delete();

        return back()->with('success', 'Pengalaman berhasil dihapus.');
    }
}
