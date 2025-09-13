<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class CsvImportController extends Controller
{
    /**
     * Show the CSV import form.
     */
    public function create()
    {
        return Inertia::render('csv-import');
    }

    /**
     * Process the CSV import.
     */
    public function store(Request $request)
    {
        $request->validate([
            'csv_file' => 'required|file|mimes:csv,txt|max:5120', // 5MB max
        ]);

        $file = $request->file('csv_file');
        $csvData = array_map('str_getcsv', file($file->path()));
        
        // Remove header row
        $header = array_shift($csvData);
        
        $imported = 0;
        $errors = [];
        
        foreach ($csvData as $index => $row) {
            if (count($row) < 2) {
                continue; // Skip incomplete rows
            }
            
            $data = [
                'name' => $row[0] ?? '',
                'employee_id' => $row[1] ?? '',
                'quotes' => $row[2] ?? null,
                'phone' => $row[3] ?? null,
            ];
            
            $validator = Validator::make($data, [
                'name' => 'required|string|max:255',
                'employee_id' => 'required|string|max:255|unique:employees,employee_id',
                'quotes' => 'nullable|string|max:500',
                'phone' => 'nullable|string|max:20',
            ]);
            
            if ($validator->fails()) {
                $errors[] = [
                    'row' => $index + 2, // +2 because we removed header and arrays are 0-indexed
                    'errors' => $validator->errors()->all()
                ];
                continue;
            }
            
            Employee::create($data);
            $imported++;
        }
        
        $message = "{$imported} employees imported successfully.";
        if (!empty($errors)) {
            $message .= " " . count($errors) . " rows had errors.";
        }
        
        return Inertia::render('csv-import', [
            'success' => $message,
            'errors' => $errors,
            'imported_count' => $imported
        ]);
    }
}