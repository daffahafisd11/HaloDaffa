<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Response;

class SeoController extends Controller
{
    public function sitemap(): Response
    {
        $staticUrls = [
            url('/'),
            url('/about'),
            url('/skills'),
            url('/projects'),
            url('/certificates'),
            url('/experience'),
            url('/contact'),
            url('/terminal'),
            url('/games'),
            url('/workspace'),
        ];

        $projectUrls = Project::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->pluck('slug')
            ->map(fn (string $slug) => url("/projects/{$slug}"))
            ->all();

        $allUrls = array_merge($staticUrls, $projectUrls);

        $xml = view('seo.sitemap', ['urls' => $allUrls])->render();

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }

    public function robots(): Response
    {
        $content = implode("\n", [
            'User-agent: *',
            'Allow: /',
            'Disallow: /admin',
            'Disallow: /admin/*',
            'Sitemap: '.url('/sitemap.xml'),
            '',
        ]);

        return response($content, 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
    }
}
