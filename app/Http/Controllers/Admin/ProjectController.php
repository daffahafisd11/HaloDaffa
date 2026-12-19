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
        $data = $request->validate([
            'title_id' => ['required', 'string', 'max:160'],
            'title_en' => ['required', 'string', 'max:160'],
            'slug' => [
                'nullable',
                'string',
                'max:120',
                Rule::unique('projects', 'slug')->ignore($ignore?->id),
            ],
            'category' => ['required', 'string', 'max:60'],
            'status_id' => ['required', 'string', 'max:80'],
            'status_en' => ['required', 'string', 'max:80'],
            'short_description_id' => ['required', 'string', 'max:1000'],
            'short_description_en' => ['required', 'string', 'max:1000'],
            'full_description_id' => ['required', 'string', 'max:5000'],
            'full_description_en' => ['required', 'string', 'max:5000'],
            'problem_statement_id' => ['required', 'string', 'max:3000'],
            'problem_statement_en' => ['required', 'string', 'max:3000'],
            'objectives_id' => ['nullable', 'array'],
            'objectives_en' => ['nullable', 'array'],
            'features_id' => ['nullable', 'array'],
            'features_en' => ['nullable', 'array'],
            'architecture_overview_id' => ['required', 'string', 'max:3000'],
            'architecture_overview_en' => ['required', 'string', 'max:3000'],
            'database_overview_id' => ['nullable', 'string', 'max:3000'],
            'database_overview_en' => ['nullable', 'string', 'max:3000'],
            'challenges_id' => ['nullable', 'string', 'max:3000'],
            'challenges_en' => ['nullable', 'string', 'max:3000'],
            'solutions_id' => ['nullable', 'string', 'max:3000'],
            'solutions_en' => ['nullable', 'string', 'max:3000'],
            'tech_stack' => ['nullable', 'array'],
            'repository_url' => ['nullable', 'url', 'max:255'],
            'live_demo_url' => ['nullable', 'url', 'max:255'],
            'year' => ['required', 'string', 'max:16'],
            'is_featured' => ['boolean'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
            'cover_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'gallery_files' => ['nullable', 'array'],
            'gallery_files.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        $data['slug'] = $data['slug'] ? Str::slug($data['slug']) : Str::slug($data['title_en']);
        unset($data['gallery_files']);

        return $data;
    }
}
