<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('id_card_templates', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Template name');
            $table->text('description')->nullable()->comment('Template description');
            $table->json('layout_config')->comment('JSON configuration for template layout');
            $table->string('preview_image')->nullable()->comment('Path to template preview image');
            $table->boolean('is_active')->default(true)->comment('Whether template is active');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('name');
            $table->index('is_active');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('id_card_templates');
    }
};