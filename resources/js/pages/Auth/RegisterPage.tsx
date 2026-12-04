import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        post('/register', {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register - 4test" />

            <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-4 py-10 text-white">

                {/* Background decoration */}
                <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-700/10 blur-[120px]" />
                <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-700/10 blur-[120px]" />

                <div className="relative z-10 w-full max-w-md">

                    {/* Logo */}
                    <div className="mb-7 flex flex-col items-center">
                        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 shadow-lg shadow-purple-900/30">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-8 w-8"
                                stroke="white"
                                strokeWidth="2"
                            >
                                <path d="M12 2L21 6V12C21 17 17 21 12 23C7 21 3 17 3 12V6L12 2Z" />
                                <path d="M9 12L11 14L15 10" />
                            </svg>
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight">
                            4test
                        </h1>

                        <p className="mt-1 text-xs font-medium tracking-[0.25em] text-purple-400">
                            SECURITY PLATFORM
                        </p>
                    </div>

                    {/* Register Card */}
                    <div className="rounded-2xl border border-white/10 bg-[#121216] p-7 shadow-2xl sm:p-9">

                        <div className="mb-7">
                            <div className="mb-3 inline-flex rounded-md border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-[10px] font-bold tracking-widest text-purple-400">
                                CREATE YOUR ACCOUNT
                            </div>

                            <h2 className="text-2xl font-bold">
                                Get Started
                            </h2>

                            <p className="mt-2 text-sm text-gray-400">
                                Create your account to access the 4test platform.
                            </p>
                        </div>

                        <form onSubmit={submit} className="space-y-4">

                            {/* Name */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    required
                                    className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                                />

                                {errors.name && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="name@example.com"
                                    autoComplete="email"
                                    required
                                    className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                                />

                                {errors.email && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Password
                                </label>

                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="Minimum 8 characters"
                                        autoComplete="new-password"
                                        required
                                        className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 pr-16 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-purple-400 hover:text-purple-300"
                                    >
                                        {showPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>

                                {errors.password && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Confirm Password
                                </label>

                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        placeholder="Re-enter your password"
                                        autoComplete="new-password"
                                        required
                                        className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 pr-16 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-purple-400 hover:text-purple-300"
                                    >
                                        {showConfirmPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>

                                {errors.password_confirmation && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.password_confirmation}
                                    </p>
                                )}
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="mt-3 flex w-full items-center justify-center rounded-lg bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {processing ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </form>

                        <div className="my-6 border-t border-white/10" />

                        <p className="text-center text-sm text-gray-400">
                            Already have an account?{' '}
                            <Link
                                href="/login"
                                className="font-semibold text-purple-400 hover:text-purple-300"
                            >
                                Sign In
                            </Link>
                        </p>
                    </div>

                    <p className="mt-6 text-center text-xs text-gray-600">
                        © 2026 4test Security Platform. All rights reserved.
                    </p>
                </div>
            </div>
        </>
    );
}
