import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

interface Props {
    stats: {
        employees: number;
        templates: number;
    };
    [key: string]: unknown;
}

export default function Welcome({ stats }: Props) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="ID Card Management System">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
                <div className="container mx-auto px-4 py-16">
                    {/* Navigation */}
                    <div className="flex justify-end mb-8">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <div className="space-x-4">
                                <Link
                                    href={route('login')}
                                    className="text-gray-700 hover:text-blue-600 font-medium"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                >
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-2xl mb-8">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                            </svg>
                        </div>
                        <h1 className="text-5xl font-bold text-gray-900 mb-4">
                            🆔 ID Card Management System
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            Create professional employee ID cards with ease. Manage employee data, customize templates, and generate print-ready cards in minutes.
                        </p>
                    </div>

                    {/* Stats Section */}
                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                            <div className="text-4xl font-bold text-blue-600 mb-2">{stats.employees}</div>
                            <div className="text-gray-600">Total Employees</div>
                        </div>
                        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                            <div className="text-4xl font-bold text-indigo-600 mb-2">{stats.templates}</div>
                            <div className="text-gray-600">Available Templates</div>
                        </div>
                    </div>

                    {/* Features Section */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        <div className="text-center">
                            <div className="bg-green-100 rounded-2xl p-6 mb-4">
                                <div className="text-3xl mb-2">👥</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Employee Management</h3>
                                <p className="text-gray-600 text-sm">Add, edit, and manage employee data with photos and details</p>
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="bg-yellow-100 rounded-2xl p-6 mb-4">
                                <div className="text-3xl mb-2">📁</div>
                                <h3 className="font-semibold text-gray-900 mb-2">CSV Import</h3>
                                <p className="text-gray-600 text-sm">Bulk upload employee data using CSV files</p>
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="bg-purple-100 rounded-2xl p-6 mb-4">
                                <div className="text-3xl mb-2">🎨</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Template Designer</h3>
                                <p className="text-gray-600 text-sm">Customize ID card templates with your branding</p>
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="bg-red-100 rounded-2xl p-6 mb-4">
                                <div className="text-3xl mb-2">🖨️</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Print & Export</h3>
                                <p className="text-gray-600 text-sm">Generate high-quality PDF files for printing</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
                        <h2 className="text-2xl font-bold text-center mb-8">🚀 Quick Actions</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Link
                                href="/employees"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-medium transition-colors text-center"
                            >
                                View Employees
                            </Link>
                            <Link
                                href="/employees/create"
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-medium transition-colors text-center"
                            >
                                Add Employee
                            </Link>
                            <Link
                                href="/csv-import"
                                className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-4 rounded-xl font-medium transition-colors text-center"
                            >
                                Import CSV
                            </Link>
                            <Link
                                href="/id-cards/generate"
                                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-xl font-medium transition-colors text-center"
                            >
                                Generate Cards
                            </Link>
                        </div>
                    </div>

                    {/* Get Started Section */}
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Ready to Get Started?</h2>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Join thousands of companies creating professional ID cards with our easy-to-use platform.
                        </p>
                        {!auth.user ? (
                            <div className="space-x-4">
                                <Link
                                    href={route('login')}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium transition-colors"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-4 rounded-xl font-medium transition-colors"
                                >
                                    Create Account
                                </Link>
                            </div>
                        ) : (
                            <Link
                                href={route('dashboard')}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium transition-colors"
                            >
                                Go to Dashboard
                            </Link>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="mt-16 text-center text-gray-500 text-sm">
                        Built with ❤️ for efficient ID card management
                    </div>
                </div>
            </div>
        </>
    );
}