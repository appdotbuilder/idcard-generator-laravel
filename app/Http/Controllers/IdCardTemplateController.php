<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\IdCardTemplate;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IdCardTemplateController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $templates = IdCardTemplate::latest()->paginate(20);
        
        return Inertia::render('templates/index', [
            'templates' => $templates
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('templates/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'layout_config' => 'required|array',
            'is_active' => 'boolean',
        ]);
        
        $template = IdCardTemplate::create($validated);

        return redirect()->route('templates.show', $template)
            ->with('success', 'Template created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(IdCardTemplate $template)
    {
        return Inertia::render('templates/show', [
            'template' => $template
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(IdCardTemplate $template)
    {
        return Inertia::render('templates/edit', [
            'template' => $template
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, IdCardTemplate $template)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'layout_config' => 'required|array',
            'is_active' => 'boolean',
        ]);
        
        $template->update($validated);

        return redirect()->route('templates.show', $template)
            ->with('success', 'Template updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(IdCardTemplate $template)
    {
        $template->delete();

        return redirect()->route('templates.index')
            ->with('success', 'Template deleted successfully.');
    }
}