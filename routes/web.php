<?php

use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\CsvImportController;
use App\Http\Controllers\IdCardTemplateController;
use App\Http\Controllers\IdCardGeneratorController;
use App\Http\Controllers\PdfController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Home page - ID Card Management Dashboard
Route::get('/', function () {
    $employees = \App\Models\Employee::count();
    $templates = \App\Models\IdCardTemplate::active()->count();
    
    return Inertia::render('welcome', [
        'stats' => [
            'employees' => $employees,
            'templates' => $templates,
        ]
    ]);
})->name('home');

// Employee management routes
Route::resource('employees', EmployeeController::class);

// CSV import routes
Route::controller(CsvImportController::class)->group(function () {
    Route::get('/csv-import', 'create')->name('csv-import.create');
    Route::post('/csv-import', 'store')->name('csv-import.store');
});

// Template management routes
Route::resource('templates', IdCardTemplateController::class);

// ID Card generation routes
Route::controller(IdCardGeneratorController::class)->group(function () {
    Route::get('/id-cards/generate', 'create')->name('id-cards.create');
    Route::post('/id-cards/generate', 'store')->name('id-cards.store');
});

// PDF generation routes
Route::post('/pdf', [PdfController::class, 'store'])->name('pdf.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
