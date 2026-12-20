<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use App\Services\MediaService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('Admin/Profile', [
            'profile' => Profile::query()->first(),
        ]);
    }

    public function update(Request $request, MediaService $media): RedirectResponse
    {
        $profile = Profile::query()->firstOrFail();

        $validated = $request->validate([
            'brand_name' => ['required', 'string', 'max:80'],
            'owner_name' => ['required', 'string', 'max:120'],
            'handle' => ['required', 'string', 'max:60'],
            'location' => ['required', 'string', 'max:120'],
            'role_id' => ['required', 'string', 'max:160'],
            'role_en' => ['required', 'string', 'max:160'],
            'headline_id' => ['required', 'string', 'max:220'],
            'headline_en' => ['required', 'string', 'max:220'],
            'summary_id' => ['required', 'string', 'max:2000'],
            'summary_en' => ['required', 'string', 'max:2000'],
            'bio_id' => ['required', 'string', 'max:3000'],
            'bio_en' => ['required', 'string', 'max:3000'],
            'backend_focus_id' => ['required', 'string', 'max:2000'],
            'backend_focus_en' => ['required', 'string', 'max:2000'],
            'fullstack_interest_id' => ['required', 'string', 'max:2000'],
            'fullstack_interest_en' => ['required', 'string', 'max:2000'],
            'thinking_style_id' => ['required', 'string', 'max:2000'],
            'thinking_style_en' => ['required', 'string', 'max:2000'],
            'currently_learning' => ['nullable', 'array'],
            'currently_learning.*' => ['string', 'max:160'],
            'career_goal_id' => ['required', 'string', 'max:1500'],
            'career_goal_en' => ['required', 'string', 'max:1500'],
            'workstation_profile' => ['nullable', 'array'],
            'avatar' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'remove_avatar' => ['nullable', 'boolean'],
        ]);

        if ($request->boolean('remove_avatar')) {
            $media->deleteManagedImage($profile->avatar_path);
            $validated['avatar_path'] = '/images/profile-slot.svg';
        } elseif ($request->hasFile('avatar')) {
            $media->deleteManagedImage($profile->avatar_path);
            $validated['avatar_path'] = $media->storeImage($request->file('avatar'), 'profile');
        }

        unset($validated['avatar'], $validated['remove_avatar']);

        // Preserve NOT NULL jsonb columns if cleared or omitted via multipart FormData
        $rawLearning = $validated['currently_learning'] ?? [];
        $validated['currently_learning'] = array_values(array_filter(
            array_map(static fn ($v) => trim((string) $v), is_array($rawLearning) ? $rawLearning : []),
            static fn ($v) => $v !== ''
        ));

        if (! array_key_exists('workstation_profile', $validated) || ! is_array($validated['workstation_profile'])) {
            $validated['workstation_profile'] = $profile->workstation_profile ?? [];
        }

        $profile->update($validated);

        return back()->with('success', app()->getLocale() === 'en'
            ? 'Profile & About data updated.'
            : 'Data Profil & Tentang berhasil diperbarui.');
    }
}
