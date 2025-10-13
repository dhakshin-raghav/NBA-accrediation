'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import publicationsData from '@/data/mock/student-journal-publications.json';

interface Publication {
  id: number;
  student_name: string;
  student_register_number: string;
  student_email: string;
  student_department: string;
  student_year_of_study: string;
  paper_title: string;
  author_name: string;
  first_author: string;
  number_of_students_involved: number;
  number_of_faculty_involved: number;
  position_of_student: number;
  journal_name: string;
  date_of_publication: string;
  impact_factor: string;
  citation_count?: number | null; // ✅ made optional
}

export default function JournalPublications() {
  const [publications, setPublications] = useState<Publication[]>([]);

  useEffect(() => {
    // Normalize data: ensure citation_count always exists
    const normalizedPublications = (publicationsData as any[]).map((pub) => ({
      ...pub,
      citation_count: pub.citation_count ?? 0,
    })) as Publication[];

    // Take first 50 records for better performance
    setPublications(normalizedPublications.slice(0, 50));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Student Journal Publications
          </h1>
          <p className="text-slate-600">
            Student research publications with impact metrics and citation data
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Student Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Paper Title
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Journal
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Publication Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Citations
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {publications.map((pub) => (
                  <tr
                    key={pub.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">
                        {pub.student_name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {pub.student_register_number}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-900 max-w-md">
                        {pub.paper_title}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {pub.student_department}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600 max-w-xs">
                        {pub.journal_name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-600">
                        {pub.date_of_publication}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">
                        {pub.citation_count ?? 0}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 text-sm text-slate-500">
          Showing {publications.length} of {(publicationsData as any[]).length} total publications
        </div>
      </div>
    </div>
  );
}
