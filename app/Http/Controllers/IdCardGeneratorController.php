<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\IdCardTemplate;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IdCardGeneratorController extends Controller
{
    /**
     * Show the ID card generation form.
     */
    public function create()
    {
        $employees = Employee::all();
        $templates = IdCardTemplate::active()->get();
        
        return Inertia::render('id-cards/generate', [
            'employees' => $employees,
            'templates' => $templates
        ]);
    }

    /**
     * Generate ID cards preview.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_ids' => 'required|array',
            'employee_ids.*' => 'exists:employees,id',
            'template_id' => 'required|exists:id_card_templates,id',
        ]);
        
        $employees = Employee::whereIn('id', $validated['employee_ids'])->get();
        $template = IdCardTemplate::find($validated['template_id']);
        
        return Inertia::render('id-cards/preview', [
            'employees' => $employees,
            'template' => $template,
            'can_print' => true
        ]);
    }


}