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
    created_at: string;
    updated_at: string;
}

interface Props {
    employee: Employee;
    [key: string]: unknown;
}

export default function ShowEmployee({ employee }: Props) {
    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this employee?')) {
            router.delete(route('employees.destroy', employee.id));
        }
    };

    return (
        <AppShell>
            <Head title={`Employee: ${employee.name}`} />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">👤 Employee Details</h1>
                        <p className="text-gray-600">View employee information</p>
                    </div>
                    <div className="flex space-x-4">
                        <Link
                            href={route('employees.index')}
                            className="text-gray-600 hover:text-gray-900 font-medium"
                        >
                            ← Back to Employees
                        </Link>
                        <Link
                            href={route('employees.edit', employee.id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                        >
                            ✏️ Edit
                        </Link>
                    </div>
                </div>

                {/* Employee Card */}
                <div className="bg-white shadow rounded-lg overflow-hidden">
                    <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 h-20 w-20">
                                {employee.photo ? (
                                    <img
                                        className="h-20 w-20 rounded-full object-cover"
                                        src={`/storage/${employee.photo}`}
                                        alt={employee.name}
                                    />
                                ) : (
                                    <div className="h-20 w-20 rounded-full bg-gray-300 flex items-center justify-center">
                                        <span className="text-gray-700 text-2xl font-bold">
                                            {employee.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                )}
                            </div>
                            <div className="ml-6">
                                <h2 className="text-2xl font-bold text-gray-900">{employee.name}</h2>
                                <div className="flex items-center mt-2">
                                    <span className="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full">
                                        {employee.employee_id}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="px-6 py-6">
                        <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Employee ID</dt>
                                <dd className="mt-1 text-sm text-gray-900">{employee.employee_id}</dd>
                            </div>
                            
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Full Name</dt>
                                <dd className="mt-1 text-sm text-gray-900">{employee.name}</dd>
                            </div>
                            
                            {employee.phone && (
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Phone Number</dt>
                                    <dd className="mt-1 text-sm text-gray-900">
                                        <a href={`tel:${employee.phone}`} className="text-blue-600 hover:text-blue-900">
                                            {employee.phone}
                                        </a>
                                    </dd>
                                </div>
                            )}
                            
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Created</dt>
                                <dd className="mt-1 text-sm text-gray-900">
                                    {new Date(employee.created_at).toLocaleDateString()}
                                </dd>
                            </div>
                            
                            {employee.quotes && (
                                <div className="sm:col-span-2">
                                    <dt className="text-sm font-medium text-gray-500">Personal Quote</dt>
                                    <dd className="mt-1 text-sm text-gray-900 italic">
                                        "{employee.quotes}"
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </div>
                </div>

                {/* Actions */}
                <div className="bg-white shadow rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">🔧 Actions</h3>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            href={route('employees.edit', employee.id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                        >
                            ✏️ Edit Employee
                        </Link>
                        
                        <Link
                            href={`/id-cards/generate?employee_ids[]=${employee.id}`}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                        >
                            🆔 Generate ID Card
                        </Link>
                        
                        <button
                            onClick={handleDelete}
                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                        >
                            🗑️ Delete Employee
                        </button>
                    </div>
                </div>

                {/* ID Card Preview */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">🆔 ID Card Preview</h3>
                    <p className="text-gray-600 mb-4">This is how this employee's information would appear on an ID card:</p>
                    
                    <div className="flex justify-center">
                        <div className="w-80 h-48 bg-blue-600 rounded-lg shadow-lg flex flex-col justify-between p-6 text-white">
                            {/* Company Logo Area */}
                            <div className="flex justify-between items-start">
                                <div className="w-12 h-12 bg-white bg-opacity-20 rounded flex items-center justify-center">
                                    <span className="text-xs font-bold opacity-75">LOGO</span>
                                </div>
                            </div>

                            {/* Employee Info */}
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-full mx-auto mb-3 overflow-hidden bg-white bg-opacity-20 flex items-center justify-center">
                                    {employee.photo ? (
                                        <img
                                            src={`/storage/${employee.photo}`}
                                            alt={employee.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-xl font-bold opacity-50">
                                            {employee.name.charAt(0).toUpperCase()}
                                        </span>
                                    )}
                                </div>
                                <div className="font-bold text-sm mb-1">
                                    {employee.name.toUpperCase()}
                                </div>
                                <div className="text-xs opacity-90">
                                    ID: {employee.employee_id}
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="text-center">
                                {employee.phone && (
                                    <div className="text-xs opacity-75">
                                        📞 {employee.phone}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}