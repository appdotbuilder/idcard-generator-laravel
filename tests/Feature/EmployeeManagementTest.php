<?php

use App\Models\Employee;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

beforeEach(function () {
    Storage::fake('public');
});

it('can view employees index', function () {
    Employee::factory()->count(3)->create();

    $response = $this->get('/employees');

    $response->assertStatus(200)
        ->assertInertia(fn ($page) => $page
            ->component('employees/index')
            ->has('employees.data', 3)
        );
});

it('can create employee', function () {
    $employeeData = [
        'employee_id' => 'EMP001',
        'name' => 'John Doe',
        'phone' => '+1-555-0123',
        'quotes' => 'Work hard, dream big',
    ];

    $response = $this->post('/employees', $employeeData);

    $this->assertDatabaseHas('employees', $employeeData);
    
    $employee = Employee::where('employee_id', 'EMP001')->first();
    $response->assertRedirect('/employees/' . $employee->id);
});

it('can import employees from csv', function () {
    $csvContent = "Nama Karyawan,ID Karyawan,Quotes,Nomor Telepon\n";
    $csvContent .= "John Doe,EMP001,Work hard dream big,+1-555-0123\n";

    $csvFile = UploadedFile::fake()->createWithContent('employees.csv', $csvContent);

    $response = $this->post('/csv-import', [
        'csv_file' => $csvFile,
    ]);

    $this->assertDatabaseHas('employees', [
        'name' => 'John Doe',
        'employee_id' => 'EMP001',
    ]);
});

it('can generate id card preview', function () {
    $employee = Employee::factory()->create();
    $template = \App\Models\IdCardTemplate::factory()->create();

    $response = $this->post('/id-cards/generate', [
        'employee_ids' => [$employee->id],
        'template_id' => $template->id,
    ]);

    $response->assertStatus(200)
        ->assertInertia(fn ($page) => $page
            ->component('id-cards/preview')
            ->where('template.id', $template->id)
        );
});