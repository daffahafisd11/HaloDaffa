<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('contact_messages', function (Blueprint $table) {
            $table->string('status', 20)->default('unread')->after('message');
            $table->string('ip_address', 45)->nullable()->after('status');
            $table->timestamp('read_at')->nullable()->after('ip_address');
            $table->softDeletes();

            $table->index(['status', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::table('contact_messages', function (Blueprint $table) {
            $table->dropIndex(['status', 'created_at']);
            $table->dropSoftDeletes();
            $table->dropColumn(['status', 'ip_address', 'read_at']);
        });
    }
};
