import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    phone?: string;
    quotes?: string;
    photo?: string;
}

interface Template {
    id: number;
    name: string;
    description?: string;
    layout_config: {
        front: {
            background_color: string;
            text_color: string;
            name_position: { x: number; y: number };
            id_position: { x: number; y: number };
            logo_position: { x: number; y: number };
            photo_position: { x: number; y: number };
        };
        back: {
            background_color: string;
            text_color: string;
            barcode_position: { x: number; y: number };
            quotes_position: { x: number; y: number };
        };
    };
}

interface Props {
    employees: Employee[];
    templates: Template[];
    [key: string]: unknown;
}

export default function GenerateIdCards({ employees, templates }: Props) {
    const [selectedEmployees, setSelectedEmployees] = useState<number[]>([]);
    const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
    const [selectAll, setSelectAll] = useState(false);

    const handleEmployeeToggle = (employeeId: number) => {
        if (selectedEmployees.includes(employeeId)) {
            setSelectedEmployees(selectedEmployees.filter(id => id !== employeeId));
        } else {
            setSelectedEmployees([...selectedEmployees, employeeId]);
        }
    };

    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedEmployees([]);
        } else {
            setSelectedEmployees(employees.map(emp => emp.id));
        }
        setSelectAll(!selectAll);
    };

    const handleGeneratePreview = () => {
        if (selectedEmployees.length === 0 || !selectedTemplate) return;

        router.post(route('id-cards.store'), {
            employee_ids: selectedEmployees,
            template_id: selectedTemplate,
        });
    };

    const selectedTemplateData = templates.find(t => t.id === selectedTemplate);

    return (
        <AppShell>
            <Head title="Generate ID Cards" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">🆔 Generate ID Cards</h1>
                        <p className="text-gray-600">Select employees and template to generate ID cards</p>
                    </div>
                    <Link
                        href="/"
                        className="text-gray-600 hover:text-gray-900 font-medium"
                    >
                        ← Back to Home
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Employee Selection */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-medium text-gray-900">👥 Select Employees</h2>
                                <div className="flex items-center space-x-2">
                                    <input
                                        type="checkbox"
                                        id="select-all"
                                        checked={selectAll}
                                        onChange={handleSelectAll}
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="select-all" className="text-sm text-gray-700">
                                        Select All ({employees.length})
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                            {employees.length > 0 ? (
                                <div className="divide-y divide-gray-200">
                                    {employees.map((employee) => (
                                        <div key={employee.id} className="px-6 py-4">
                                            <div className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    id={`employee-${employee.id}`}
                                                    checked={selectedEmployees.includes(employee.id)}
                                                    onChange={() => handleEmployeeToggle(employee.id)}
                                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                />
                                                <div className="ml-3 flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10">
                                                        {employee.photo ? (
                                                            <img
                                                                className="h-10 w-10 rounded-full object-cover"
                                                                src={`/storage/${employee.photo}`}
                                                                alt={employee.name}
                                                            />
                                                        ) : (
                                                            <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                                                                <span className="text-gray-700 text-sm font-medium">
                                                                    {employee.name.charAt(0).toUpperCase()}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="ml-3">
                                                        <div className="text-sm font-medium text-gray-900">
                                                            {employee.name}
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            {employee.employee_id}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="px-6 py-12 text-center">
                                    <p className="text-gray-500">No employees found.</p>
                                    <Link
                                        href={route('employees.create')}
                                        className="mt-2 text-blue-600 hover:text-blue-900 font-medium"
                                    >
                                        Add employees first
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Template Selection */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-lg font-medium text-gray-900">🎨 Select Template</h2>
                        </div>
                        <div className="p-6">
                            {templates.length > 0 ? (
                                <div className="space-y-4">
                                    {templates.map((template) => (
                                        <div
                                            key={template.id}
                                            className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                                                selectedTemplate === template.id
                                                    ? 'border-blue-500 bg-blue-50'
                                                    : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                            onClick={() => setSelectedTemplate(template.id)}
                                        >
                                            <div className="flex items-center">
                                                <input
                                                    type="radio"
                                                    name="template"
                                                    value={template.id}
                                                    checked={selectedTemplate === template.id}
                                                    onChange={() => setSelectedTemplate(template.id)}
                                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                                />
                                                <div className="ml-3">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {template.name}
                                                    </div>
                                                    {template.description && (
                                                        <div className="text-sm text-gray-500">
                                                            {template.description}
                                                        </div>
                                                    )}
                                                    <div className="flex items-center mt-2 space-x-4">
                                                        <div className="flex items-center">
                                                            <div
                                                                className="w-4 h-4 rounded border mr-2"
                                                                style={{ backgroundColor: template.layout_config.front.background_color }}
                                                            />
                                                            <span className="text-xs text-gray-500">Front</span>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <div
                                                                className="w-4 h-4 rounded border mr-2"
                                                                style={{ backgroundColor: template.layout_config.back.background_color }}
                                                            />
                                                            <span className="text-xs text-gray-500">Back</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <p className="text-gray-500">No templates available.</p>
                                    <Link
                                        href={route('templates.create')}
                                        className="mt-2 text-blue-600 hover:text-blue-900 font-medium"
                                    >
                                        Create a template first
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Template Preview */}
                {selectedTemplateData && (
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-lg font-medium text-gray-900">👁️ Template Preview</h2>
                        </div>
                        <div className="p-6">
                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Front Preview */}
                                <div className="text-center">
                                    <h3 className="text-sm font-medium text-gray-700 mb-4">Front Side</h3>
                                    <div
                                        className="mx-auto w-64 h-40 rounded-lg shadow-lg flex flex-col justify-between p-4 text-white relative"
                                        style={{
                                            backgroundColor: selectedTemplateData.layout_config.front.background_color,
                                            color: selectedTemplateData.layout_config.front.text_color,
                                        }}
                                    >
                                        <div className="text-left">
                                            <div className="w-8 h-8 bg-white rounded opacity-50 mb-2"></div>
                                            <div className="text-xs opacity-75">COMPANY LOGO</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="w-16 h-16 bg-white rounded-full mx-auto mb-2 opacity-50"></div>
                                            <div className="font-bold text-sm">EMPLOYEE NAME</div>
                                            <div className="text-xs opacity-75">EMP001</div>
                                        </div>
                                        <div></div>
                                    </div>
                                </div>

                                {/* Back Preview */}
                                <div className="text-center">
                                    <h3 className="text-sm font-medium text-gray-700 mb-4">Back Side</h3>
                                    <div
                                        className="mx-auto w-64 h-40 rounded-lg shadow-lg flex flex-col justify-center items-center p-4"
                                        style={{
                                            backgroundColor: selectedTemplateData.layout_config.back.background_color,
                                            color: selectedTemplateData.layout_config.back.text_color,
                                        }}
                                    >
                                        <div className="w-24 h-24 bg-black opacity-20 mb-4 flex items-center justify-center">
                                            <div className="text-xs">BARCODE</div>
                                        </div>
                                        <div className="text-xs text-center italic opacity-75">
                                            "Employee quote will appear here"
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Generation Summary */}
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">📋 Generation Summary</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">{selectedEmployees.length}</div>
                            <div className="text-gray-600">Selected Employees</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-indigo-600">
                                {selectedTemplate ? '1' : '0'}
                            </div>
                            <div className="text-gray-600">Selected Template</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">
                                {selectedEmployees.length * 2}
                            </div>
                            <div className="text-gray-600">Total Card Sides</div>
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <button
                            onClick={handleGeneratePreview}
                            disabled={selectedEmployees.length === 0 || !selectedTemplate}
                            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-3 rounded-lg font-medium transition-colors"
                        >
                            {selectedEmployees.length === 0 && !selectedTemplate
                                ? 'Select employees and template'
                                : selectedEmployees.length === 0
                                ? 'Select employees'
                                : !selectedTemplate
                                ? 'Select template'
                                : `Generate Preview (${selectedEmployees.length} cards)`}
                        </button>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}