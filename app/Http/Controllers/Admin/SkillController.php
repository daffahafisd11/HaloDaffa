<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use App\Models\SkillCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class SkillController extends Controller
{
    public function index(): Response
    {
        $categories = SkillCategory::query()
            ->orderBy('sort_order')
            ->with(['skills' => fn ($q) => $q->orderBy('sort_order')])
            ->get();

        return Inertia::render('Admin/Skills', [
            'categories' => $categories,
        ]);
    }

    public function storeCategory(Request $request): RedirectResponse
    {
        $rawSlug = trim((string) $request->input('slug', ''));
        $normalizedSlug = Str::slug($rawSlug !== '' ? $rawSlug : (string) $request->input('name_en', ''));
        if ($rawSlug === '') {
            if ($normalizedSlug === '') {
                $normalizedSlug = 'category-'.Str::lower(Str::random(5));
            }
            $base = $normalizedSlug;
            $suffix = 2;
            while (SkillCategory::where('slug', $normalizedSlug)->exists()) {
                $normalizedSlug = "{$base}-{$suffix}";
                $suffix++;
            }
        }
        $request->merge(['slug' => $normalizedSlug]);

        $validated = $request->validate([
            'name_id' => ['required', 'string', 'max:120'],
            'name_en' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'string', 'max:80', 'unique:skill_categories,slug'],
            'sort_order' => ['integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        SkillCategory::create($validated);

        return back()->with('success', 'Kategori keahlian berhasil ditambahkan.');
    }

    public function updateCategory(Request $request, SkillCategory $category): RedirectResponse
    {
        $request->merge(['slug' => Str::slug((string) $request->input('slug', ''))]);

        $validated = $request->validate([
            'name_id' => ['required', 'string', 'max:120'],
            'name_en' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'string', 'max:80', Rule::unique('skill_categories', 'slug')->ignore($category->id)],
            'sort_order' => ['integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $category->update($validated);

        return back()->with('success', 'Kategori keahlian diperbarui.');
    }

    public function destroyCategory(SkillCategory $category): RedirectResponse
    {
        $category->delete();

        return back()->with('success', 'Kategori keahlian dihapus.');
    }

    public function storeSkill(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'skill_category_id' => ['required', 'exists:skill_categories,id'],
            'name' => ['required', 'string', 'max:120'],
            'icon' => ['required', 'string', 'max:60'],
            'description_id' => ['required', 'string', 'max:1000'],
            'description_en' => ['required', 'string', 'max:1000'],
            'proficiency_label_id' => ['nullable', 'string', 'max:60'],
            'proficiency_label_en' => ['nullable', 'string', 'max:60'],
            'sort_order' => ['integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        Skill::create($validated);

        return back()->with('success', 'Keahlian berhasil ditambahkan.');
    }

    public function updateSkill(Request $request, Skill $skill): RedirectResponse
    {
        $validated = $request->validate([
            'skill_category_id' => ['required', 'exists:skill_categories,id'],
            'name' => ['required', 'string', 'max:120'],
            'icon' => ['required', 'string', 'max:60'],
            'description_id' => ['required', 'string', 'max:1000'],
            'description_en' => ['required', 'string', 'max:1000'],
            'proficiency_label_id' => ['nullable', 'string', 'max:60'],
            'proficiency_label_en' => ['nullable', 'string', 'max:60'],
            'sort_order' => ['integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $skill->update($validated);

        return back()->with('success', 'Keahlian berhasil diperbarui.');
    }

    public function destroySkill(Skill $skill): RedirectResponse
    {
        $skill->delete();

        return back()->with('success', 'Keahlian berhasil dihapus.');
    }
}
