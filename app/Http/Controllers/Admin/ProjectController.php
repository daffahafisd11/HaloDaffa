<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Services\MediaService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Projects', [
            'projects' => Project::query()->orderBy('sort_order')->with('images')->get(),
        ]);
    }

    public function store(Request $request, MediaService $media): RedirectResponse
    {
        $validated = $this->validateProject($request);

        DB::transaction(function () use ($request, $validated, $media) {
            if ($request->hasFile('cover_file')) {
                $validated['cover_image'] = $media->storeImage($request->file('cover_file'), 'projects');
            }

            unset($validated['cover_file']);
            $project = Project::create($validated);

            if ($request->hasFile('gallery_files')) {
                foreach ($request->file('gallery_files') as $idx => $file) {
                    ProjectImage::create([
                        'project_id' => $project->id,
                        'image_path' => $media->storeImage($file, 'projects'),
                        'sort_order' => $idx + 1,
                    ]);
                }
            }
        });

        return back()->with('success', 'Proyek berhasil ditambahkan.');
    }

    public function update(Request $request, Project $project, MediaService $media): RedirectResponse
    {
        $validated = $this->validateProject($request, $project);

        DB::transaction(function () use ($request, $project, $validated, $media) {
            if ($request->hasFile('cover_file')) {
                $media->deleteManagedImage($project->cover_image);
                $validated['cover_image'] = $media->storeImage($request->file('cover_file'), 'projects');
            }

            unset($validated['cover_file']);
            $project->update($validated);

            if ($request->hasFile('gallery_files')) {
                $nextSort = (int) $project->images()->max('sort_order') + 1;
                foreach ($request->file('gallery_files') as $file) {
                    ProjectImage::create([
                        'project_id' => $project->id,
                        'image_path' => $media->storeImage($file, 'projects'),
                        'sort_order' => $nextSort++,
                    ]);
                }
            }
        });

        return back()->with('success', 'Proyek berhasil diperbarui.');
    }

    public function destroy(Project $project, MediaService $media): RedirectResponse
    {
        $media->deleteManagedImage($project->cover_image);
        foreach ($project->images as $img) {
            $media->deleteManagedImage($img->image_path);
        }
        $project->delete();

        return back()->with('success', 'Proyek berhasil dihapus.');
    }

    public function destroyImage(ProjectImage $image, MediaService $media): RedirectResponse
    {
        $media->deleteManagedImage($image->image_path);
        $image->delete();

        return back()->with('success', 'Screenshot proyek dihapus.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validateProject(Request $request, ?Project $ignore = null): array
    {
        $rawSlug = trim((string) $request->input('slug', ''));
        $slugSource = $rawSlug !== '' ? $rawSlug : (string) $request->input('title_en', '');
        $normalizedSlug = Str::slug($slugSource);

        if ($rawSlug === '') {
            if ($normalizedSlug === '') {
                $normalizedSlug = 'project-'.Str::lower(Str::random(6));
            }
            $baseSlug = $normalizedSlug;
            $suffix = 2;
            while (
                Project::withTrashed()
                    ->where('slug', $normalizedSlug)
                    ->when($ignore, fn ($q) => $q->where('id', '!=', $ignore->id))
                    ->exists()
            ) {
                $normalizedSlug = "{$baseSlug}-{$suffix}";
                $suffix++;
            }
        }

        $request->merge(['slug' => $normalizedSlug]);

        $data = $request->validate([
            'title_id' => ['required', 'string', 'max:160'],
            'title_en' => ['required', 'string', 'max:160'],
            'slug' => [
                'required',
                'string',
                'max:120',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                Rule::unique('projects', 'slug')->ignore($ignore?->id),
            ],
            'category' => ['required', 'string', 'max:60'],
            'status_id' => ['required', 'string', 'max:80'],
            'status_en' => ['required', 'string', 'max:80'],
            'short_description_id' => ['required', 'string', 'max:1000'],
            'short_description_en' => ['required', 'string', 'max:1000'],
            'full_description_id' => ['required', 'string', 'max:5000'],
            'full_description_en' => ['required', 'string', 'max:5000'],
            'problem_statement_id' => ['nullable', 'string', 'max:3000'],
            'problem_statement_en' => ['nullable', 'string', 'max:3000'],
            'objectives_id' => ['nullable', 'array'],
            'objectives_id.*' => ['nullable', 'string', 'max:500'],
            'objectives_en' => ['nullable', 'array'],
            'objectives_en.*' => ['nullable', 'string', 'max:500'],
            'features_id' => ['nullable', 'array'],
            'features_id.*' => ['nullable', 'string', 'max:500'],
            'features_en' => ['nullable', 'array'],
            'features_en.*' => ['nullable', 'string', 'max:500'],
            'architecture_overview_id' => ['nullable', 'string', 'max:3000'],
            'architecture_overview_en' => ['nullable', 'string', 'max:3000'],
            'database_overview_id' => ['nullable', 'string', 'max:3000'],
            'database_overview_en' => ['nullable', 'string', 'max:3000'],
            'challenges_id' => ['nullable', 'string', 'max:3000'],
            'challenges_en' => ['nullable', 'string', 'max:3000'],
            'solutions_id' => ['nullable', 'string', 'max:3000'],
            'solutions_en' => ['nullable', 'string', 'max:3000'],
            'tech_stack' => ['nullable', 'array'],
            'tech_stack.*' => ['nullable', 'string', 'max:80'],
            'repository_url' => ['nullable', 'url:http,https', 'max:255'],
            'live_demo_url' => ['nullable', 'url:http,https', 'max:255'],
            'year' => ['required', 'string', 'max:16'],
            'is_featured' => ['boolean'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
            'cover_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'gallery_files' => ['nullable', 'array'],
            'gallery_files.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        // Normalize NOT NULL string & JSONB array columns so optional inputs never violate PostgreSQL constraints
        // and cleared arrays in multipart/form-data properly reset to [].
        $data['problem_statement_id'] = trim((string) ($data['problem_statement_id'] ?? ''));
        $data['problem_statement_en'] = trim((string) ($data['problem_statement_en'] ?? ''));
        $data['architecture_overview_id'] = trim((string) ($data['architecture_overview_id'] ?? ''));
        $data['architecture_overview_en'] = trim((string) ($data['architecture_overview_en'] ?? ''));

        foreach (['objectives_id', 'objectives_en', 'features_id', 'features_en', 'tech_stack'] as $arrayField) {
            $rawItems = $data[$arrayField] ?? [];
            $data[$arrayField] = array_values(array_filter(
                array_map(static fn ($item) => trim((string) $item), is_array($rawItems) ? $rawItems : []),
                static fn ($item) => $item !== ''
            ));
        }

        unset($data['gallery_files']);

        return $data;
    }
}
