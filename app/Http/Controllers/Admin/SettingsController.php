<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DevaDialogue;
use App\Models\SocialLink;
use App\Models\Translation;
use App\Models\WebsiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class SettingsController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Settings', [
            'settings' => WebsiteSetting::query()->orderBy('key')->get(),
            'socialLinks' => SocialLink::query()->orderBy('sort_order')->get(),
            'translations' => Translation::query()->orderBy('group')->orderBy('key')->get(),
            'devaDialogues' => DevaDialogue::query()->orderBy('context')->orderBy('key')->get(),
        ]);
    }

    public function updateSettings(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'settings' => ['required', 'array'],
            'settings.*.id' => ['required', 'exists:website_settings,id'],
            'settings.*.value_id' => ['nullable', 'string', 'max:2000'],
            'settings.*.value_en' => ['nullable', 'string', 'max:2000'],
        ]);

        DB::transaction(function () use ($validated) {
            foreach ($validated['settings'] as $item) {
                $setting = WebsiteSetting::find($item['id']);
                $setting?->update([
                    'value_id' => $item['value_id'],
                    'value_en' => $item['value_en'],
                ]);
            }
        });

        return back()->with('success', 'Pengaturan website diperbarui.');
    }

    public function storeSocialLink(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'platform' => ['required', 'string', 'max:60'],
            'label' => ['required', 'string', 'max:120'],
            'url' => ['required', 'string', 'max:255', 'regex:/^(https?:\/\/|mailto:)/i'],
            'icon' => ['required', 'string', 'max:60'],
            'sort_order' => ['integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        SocialLink::create($validated);

        return back()->with('success', 'Tautan sosial ditambahkan.');
    }

    public function updateSocialLink(Request $request, SocialLink $socialLink): RedirectResponse
    {
        $validated = $request->validate([
            'platform' => ['required', 'string', 'max:60'],
            'label' => ['required', 'string', 'max:120'],
            'url' => ['required', 'string', 'max:255', 'regex:/^(https?:\/\/|mailto:)/i'],
            'icon' => ['required', 'string', 'max:60'],
            'sort_order' => ['integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $socialLink->update($validated);

        return back()->with('success', 'Tautan sosial diperbarui.');
    }

    public function destroySocialLink(SocialLink $socialLink): RedirectResponse
    {
        $socialLink->delete();

        return back()->with('success', 'Tautan sosial dihapus.');
    }

    public function storeTranslation(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'group' => ['required', 'string', 'max:60'],
            'key' => ['required', 'string', 'max:100'],
            'text_id' => ['required', 'string', 'max:2000'],
            'text_en' => ['required', 'string', 'max:2000'],
        ]);

        Translation::updateOrCreate(
            ['group' => $validated['group'], 'key' => $validated['key']],
            ['text_id' => $validated['text_id'], 'text_en' => $validated['text_en']]
        );

        return back()->with('success', 'Terjemahan disimpan.');
    }

    public function updateTranslation(Request $request, Translation $translation): RedirectResponse
    {
        $validated = $request->validate([
            'text_id' => ['required', 'string', 'max:2000'],
            'text_en' => ['required', 'string', 'max:2000'],
        ]);

        $translation->update($validated);

        return back()->with('success', 'Terjemahan diperbarui.');
    }

    public function updateDevaDialogue(Request $request, DevaDialogue $dialogue): RedirectResponse
    {
        $validated = $request->validate([
            'text_id' => ['required', 'string', 'max:1000'],
            'text_en' => ['required', 'string', 'max:1000'],
            'state' => ['required', 'string', 'max:30'],
            'is_active' => ['boolean'],
        ]);

        $dialogue->update($validated);

        return back()->with('success', 'Dialog Deva diperbarui.');
    }
}
