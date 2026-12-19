<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certificate;
use App\Models\ContactMessage;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $stats = [
            'projects' => Project::query()->count(),
            'certificates' => Certificate::query()->count(),
            'skills' => Skill::query()->count(),
            'experiences' => Experience::query()->count(),
            'unread_messages' => ContactMessage::query()->where('status', 'unread')->count(),
        ];

        $recentMessages = ContactMessage::query()
            ->latest()
            ->limit(5)
            ->get(['id', 'name', 'email', 'subject', 'status', 'created_at']);

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentMessages' => $recentMessages,
        ]);
    }
}
