import React from 'react';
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
    template: Template;
    can_print: boolean;
    [key: string]: unknown;
}

export default function IdCardPreview({ employees, template, can_print }: Props) {
    const handlePrint = () => {
        router.post(route('pdf.store'), {
            employee_ids: employees.map(emp => emp.id),
            template_id: template.id,
        });
    };

    return (
        <AppShell>
            <Head title="ID Card Preview" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">👁️ ID Card Preview</h1>
                        <p className="text-gray-600">
                            Preview of {employees.length} ID cards using {template.name} template
                        </p>
                    </div>
                    <div className="flex space-x-4">
                        <Link
                            href={route('id-cards.create')}
                            className="text-gray-600 hover:text-gray-900 font-medium"
                        >
                            ← Back to Generator
                        </Link>
                        {can_print && (
                            <button
                                onClick={handlePrint}
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                            >
                                🖨️ Generate PDF
                            </button>
                        )}
                    </div>
                </div>

                {/* Template Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-medium text-blue-900">Template: {template.name}</h3>
                    {template.description && (
                        <p className="text-blue-700 text-sm mt-1">{template.description}</p>
                    )}
                </div>

                {/* Card Previews */}
                <div className="grid gap-8">
                    {employees.map((employee) => (
                        <div key={employee.id} className="bg-white shadow rounded-lg p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">
                                {employee.name} ({employee.employee_id})
                            </h3>
                            
                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Front Side */}
                                <div className="text-center">
                                    <h4 className="text-sm font-medium text-gray-700 mb-4">Front Side</h4>
                                    <div
                                        className="mx-auto w-80 h-48 rounded-lg shadow-lg flex flex-col justify-between p-6 relative"
                                        style={{
                                            backgroundColor: template.layout_config.front.background_color,
                                            color: template.layout_config.front.text_color,
                                        }}
                                    >
                                        {/* Company Logo Area */}
                                        <div className="absolute top-4 left-4">
                                            <div className="w-12 h-12 bg-white bg-opacity-20 rounded flex items-center justify-center">
                                                <span className="text-xs font-bold opacity-75">LOGO</span>
                                            </div>
                                        </div>

                                        {/* Employee Photo and Info */}
                                        <div className="flex-1 flex flex-col justify-center items-center">
                                            <div className="w-20 h-20 rounded-full mb-3 overflow-hidden bg-white bg-opacity-20 flex items-center justify-center">
                                                {employee.photo ? (
                                                    <img
                                                        src={`/storage/${employee.photo}`}
                                                        alt={employee.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <span className="text-2xl font-bold opacity-50">
                                                        {employee.name.charAt(0).toUpperCase()}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-center">
                                                <div className="font-bold text-base mb-1">
                                                    {employee.name.toUpperCase()}
                                                </div>
                                                <div className="text-sm opacity-90">
                                                    ID: {employee.employee_id}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Phone (if available) */}
                                        {employee.phone && (
                                            <div className="text-xs opacity-75 text-center">
                                                📞 {employee.phone}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Back Side */}
                                <div className="text-center">
                                    <h4 className="text-sm font-medium text-gray-700 mb-4">Back Side</h4>
                                    <div
                                        className="mx-auto w-80 h-48 rounded-lg shadow-lg flex flex-col justify-center items-center p-6"
                                        style={{
                                            backgroundColor: template.layout_config.back.background_color,
                                            color: template.layout_config.back.text_color,
                                        }}
                                    >
                                        {/* Barcode Area */}
                                        <div className="w-32 h-32 bg-black bg-opacity-20 mb-4 flex items-center justify-center rounded">
                                            <div className="text-center">
                                                <div className="text-xs font-bold mb-1">QR CODE</div>
                                                <div className="text-xs opacity-75">{employee.employee_id}</div>
                                            </div>
                                        </div>

                                        {/* Quote */}
                                        {employee.quotes && (
                                            <div className="text-xs text-center italic opacity-90 max-w-64">
                                                "{employee.quotes}"
                                            </div>
                                        )}

                                        {/* Company Info */}
                                        <div className="mt-4 text-xs text-center opacity-75">
                                            <div>Your Company Name</div>
                                            <div>www.company.com</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Print Instructions */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-yellow-900 mb-4">🖨️ Printing Instructions</h3>
                    <div className="space-y-2 text-yellow-800">
                        <p>• Use high-quality card stock (300gsm recommended)</p>
                        <p>• Print at actual size (100% scale)</p>
                        <p>• Ensure color profiles match your printer</p>
                        <p>• Cut along the guidelines for best results</p>
                        <p>• Consider laminating for durability</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-center space-x-4">
                    <Link
                        href={route('id-cards.create')}
                        className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                    >
                        ← Modify Selection
                    </Link>
                    {can_print && (
                        <button
                            onClick={handlePrint}
                            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
                        >
                            🖨️ Download PDF ({employees.length} cards)
                        </button>
                    )}
                </div>
            </div>
        </AppShell>
    );
}