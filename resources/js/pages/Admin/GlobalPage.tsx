
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

export default function GlobalPage() {
    const [status, setStatus] = useState<'Pending' | 'Approved' | 'Rejected'>('Pending');
    const [reviewerNotes, setReviewerNotes] = useState('');
    const [checkedItems, setCheckedItems] = useState<number[]>([]);

    const checklist = [
        'Root cause vulnerability sudah diperbaiki',
        'Validasi authorization sudah diterapkan',
        'Pengujian ulang sudah dilakukan',
        'Dokumentasi remediation sudah diperbarui',
    ];

    const toggleChecklist = (index: number) => {
        setCheckedItems((prev) =>
            prev.includes(index)
                ? prev.filter((item) => item !== index)
                : [...prev, index],
        );
    };

    const handleApproval = (value: 'Approved' | 'Rejected') => {
        setStatus(value);
    };

    return (
        <LayoutApp>
            <Head title="Vulnerability Detail & Remediation Approval" />

            <div className="space-y-6 p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <p className="text-sm text-gray-500">
                            Security Management / Vulnerabilities / Detail
                        </p>
                        <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                            Vulnerability Detail
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Review vulnerability findings and remediation approval.
                        </p>
                    </div>

                    <span
                        className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
                            status === 'Approved'
                                ? 'bg-green-100 text-green-700'
                                : status === 'Rejected'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-yellow-100 text-yellow-700'
                        }`}
                    >
                        {status}
                    </span>
                </div>

                {/* Vulnerability Information */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex flex-col justify-between gap-4 md:flex-row">
                        <div>
                            <p className="text-sm font-medium text-gray-500">
                                Vulnerability ID
                            </p>
                            <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
                                SEC-2024-8902
                            </h2>
                        </div>

                        <span className="h-fit w-fit rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                            High Risk
                        </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        <InfoItem label="Vulnerability Type" value="BOLA" />
                        <InfoItem label="CVSS Score" value="8.5 / 10" />
                        <InfoItem label="OWASP Category" value="A01:2021" />
                        <InfoItem label="Severity" value="High" />
                    </div>

                    <div className="mt-6 border-t border-gray-200 pt-5 dark:border-gray-700">
                        <p className="text-sm font-medium text-gray-500">
                            Affected Endpoint
                        </p>
                        <code className="mt-2 block rounded-lg bg-gray-100 p-3 text-sm text-red-600 dark:bg-gray-900">
                            /api/v1/users/{'{userId}'}
                        </code>
                    </div>
                </div>

                {/* Description */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                        Vulnerability Description
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300">
                        Broken Object Level Authorization (BOLA) merupakan
                        kelemahan pada mekanisme authorization yang dapat
                        menyebabkan pengguna mengakses objek yang bukan
                        menjadi hak aksesnya.
                    </p>
                </div>

                {/* Remediation */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                        Remediation Recommendation
                    </h2>

                    <div className="mt-4 space-y-3">
                        <RemediationItem
                            number="01"
                            title="Implement Authorization Checks"
                            description="Pastikan setiap permintaan memeriksa hak akses pengguna terhadap objek yang diminta."
                        />
                        <RemediationItem
                            number="02"
                            title="Validate Object Ownership"
                            description="Validasi kepemilikan objek berdasarkan identitas pengguna yang sedang login."
                        />
                        <RemediationItem
                            number="03"
                            title="Apply Server-side Validation"
                            description="Jangan hanya mengandalkan validasi dari sisi frontend."
                        />
                        <RemediationItem
                            number="04"
                            title="Perform Security Retesting"
                            description="Lakukan pengujian ulang untuk memastikan perbaikan sudah berjalan."
                        />
                    </div>
                </div>

                {/* Checklist */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center justify-between gap-3">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                            Remediation Checklist
                        </h2>
                        <span className="text-sm text-gray-500">
                            {checkedItems.length}/{checklist.length} Completed
                        </span>
                    </div>

                    <div className="mt-5 space-y-4">
                        {checklist.map((item, index) => (
                            <label
                                key={index}
                                className="flex cursor-pointer items-center gap-3 text-sm text-gray-700 dark:text-gray-300"
                            >
                                <input
                                    type="checkbox"
                                    checked={checkedItems.includes(index)}
                                    onChange={() => toggleChecklist(index)}
                                    className="h-4 w-4 rounded border-gray-300 text-blue-600"
                                />
                                <span
                                    className={
                                        checkedItems.includes(index)
                                            ? 'text-gray-400 line-through'
                                            : ''
                                    }
                                >
                                    {item}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Reviewer Notes */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                        Reviewer Notes
                    </h2>

                    <textarea
                        value={reviewerNotes}
                        onChange={(e) => setReviewerNotes(e.target.value)}
                        rows={4}
                        placeholder="Write reviewer notes here..."
                        className="mt-4 w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                    />
                </div>

                {/* Approval */}
                <div className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 md:flex-row md:items-center">
                    <div>
                        <h2 className="font-bold text-gray-900 dark:text-white">
                            Remediation Approval
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Review the remediation before making a decision.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={() => handleApproval('Rejected')}
                            className="rounded-lg border border-red-300 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                        >
                            Reject
                        </button>

                        <button
                            type="button"
                            onClick={() => handleApproval('Approved')}
                            className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                        >
                            Approve
                        </button>
                    </div>
                </div>
            </div>
        </LayoutApp>
    );
}

function InfoItem({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                {value}
            </p>
        </div>
    );
}

function RemediationItem({
    number,
    title,
    description,
}: {
    number: string;
    title: string;
    description: string;
}) {
    return (
        <div className="flex gap-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
            <span className="font-bold text-blue-600">{number}</span>
            <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{description}</p>
            </div>
        </div>
    );
}
