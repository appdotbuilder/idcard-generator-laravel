import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface ImportError {
    row: number;
    errors: string[];
}

interface Props {
    success?: string;
    errors?: ImportError[];
    imported_count?: number;
    [key: string]: unknown;
}

export default function CsvImport({ success, errors, imported_count }: Props) {
    const { data, setData, post, processing, errors: formErrors, progress } = useForm({
        csv_file: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('csv-import.store'), {
            forceFormData: true,
        });
    };

    const sampleCsvData = `Nama Karyawan,ID Karyawan,Quotes,Nomor Telepon
John Doe,EMP001,"Work hard dream big",+1-555-0123
Jane Smith,EMP002,"Innovation is key",+1-555-0124
Mike Johnson,EMP003,"Team player always",+1-555-0125`;

    const downloadSampleCsv = () => {
        const blob = new Blob([sampleCsvData], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sample_employees.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    };

    return (
        <AppShell>
            <Head title="Import CSV" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">📁 Import Employees from CSV</h1>
                        <p className="text-gray-600">Bulk upload employee data from CSV file</p>
                    </div>
                    <Link
                        href={route('employees.index')}
                        className="text-gray-600 hover:text-gray-900 font-medium"
                    >
                        ← Back to Employees
                    </Link>
                </div>

                {/* Success Message */}
                {success && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-green-800">Import Successful!</h3>
                                <div className="mt-2 text-sm text-green-700">
                                    <p>{success}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Import Form */}
                <div className="bg-white shadow rounded-lg">
                    <div className="p-6">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* File Upload */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Choose CSV File
                                </label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                                    <div className="space-y-1 text-center">
                                        <svg
                                            className="mx-auto h-12 w-12 text-gray-400"
                                            stroke="currentColor"
                                            fill="none"
                                            viewBox="0 0 48 48"
                                        >
                                            <path
                                                d="M8 14v20c0 4.418 7.163 8 16 8 1.381 0 2.721-.087 4-.252M8 14c0 4.418 7.163 8 16 8s16-3.582 16-8M8 14c0-4.418 7.163-8 16-8s16 3.582 16 8m0 0v14m-16-5c9.667 0 16-3.582 16-8"
                                                strokeWidth={2}
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <div className="flex text-sm text-gray-600">
                                            <label
                                                htmlFor="csv_file"
                                                className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                                            >
                                                <span>Upload CSV file</span>
                                                <input
                                                    id="csv_file"
                                                    name="csv_file"
                                                    type="file"
                                                    accept=".csv,.txt"
                                                    className="sr-only"
                                                    onChange={(e) => setData('csv_file', e.target.files?.[0] || null)}
                                                />
                                            </label>
                                            <p className="pl-1">or drag and drop</p>
                                        </div>
                                        <p className="text-xs text-gray-500">CSV or TXT files up to 5MB</p>
                                        {data.csv_file && (
                                            <p className="text-sm text-green-600 font-medium">
                                                Selected: {data.csv_file.name}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                {formErrors.csv_file && (
                                    <p className="mt-1 text-sm text-red-600">{formErrors.csv_file}</p>
                                )}
                            </div>

                            {/* Progress Bar */}
                            {progress && (
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                        style={{ width: `${progress.percentage}%` }}
                                    ></div>
                                </div>
                            )}

                            {/* Submit Button */}
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={processing || !data.csv_file}
                                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-2 px-6 border border-transparent rounded-md shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                    {processing ? 'Importing...' : 'Import CSV'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* CSV Format Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-blue-900 mb-4">📋 CSV Format Requirements</h3>
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-medium text-blue-800 mb-2">Required Columns (in this order):</h4>
                            <ul className="list-disc list-inside space-y-1 text-blue-700">
                                <li><strong>Nama Karyawan</strong> - Employee full name (required)</li>
                                <li><strong>ID Karyawan</strong> - Unique employee ID (required)</li>
                                <li><strong>Quotes</strong> - Personal quote or motto (optional)</li>
                                <li><strong>Nomor Telepon</strong> - Phone number (optional)</li>
                            </ul>
                        </div>
                        
                        <div>
                            <h4 className="font-medium text-blue-800 mb-2">Sample CSV Content:</h4>
                            <pre className="bg-white p-3 rounded border text-sm text-gray-800 overflow-x-auto">
                                {sampleCsvData}
                            </pre>
                        </div>

                        <div className="flex space-x-4">
                            <button
                                onClick={downloadSampleCsv}
                                className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                            >
                                📥 Download Sample CSV
                            </button>
                        </div>

                        <div className="text-sm text-blue-600">
                            <h4 className="font-medium mb-1">Tips:</h4>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Include header row with exact column names</li>
                                <li>Employee IDs must be unique across all employees</li>
                                <li>Use quotes around text that contains commas</li>
                                <li>Empty cells are allowed for optional fields</li>
                                <li>Maximum file size is 5MB</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Import Errors */}
                {errors && errors.length > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                        <h3 className="text-lg font-medium text-red-900 mb-4">❌ Import Errors</h3>
                        <div className="space-y-3">
                            {errors.map((error, index) => (
                                <div key={index} className="bg-white p-3 rounded border">
                                    <h4 className="font-medium text-red-800">Row {error.row}:</h4>
                                    <ul className="mt-1 list-disc list-inside text-sm text-red-700">
                                        {error.errors.map((errorMsg, errorIndex) => (
                                            <li key={errorIndex}>{errorMsg}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 text-sm text-red-600">
                            <p>Please fix the errors above and try importing again.</p>
                        </div>
                    </div>
                )}

                {/* Import Statistics */}
                {imported_count !== undefined && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                        <h3 className="text-lg font-medium text-green-900 mb-2">📊 Import Summary</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-green-600">{imported_count}</div>
                                <div className="text-green-700">Successfully Imported</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-red-600">{errors?.length || 0}</div>
                                <div className="text-red-700">Errors</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600">{imported_count + (errors?.length || 0)}</div>
                                <div className="text-blue-700">Total Processed</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AppShell>
    );
}