'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface Publication {
  id: number;
  title: string;
  authors: string;
  journal: string;
  year: number;
  impactFactor: string;
  citations: number;
}

export default function JournalPublications() {
  const [publications, setPublications] = useState<Publication[]>([]);

  useEffect(() => {
    const mockPublications: Publication[] = [
      {
        id: 1,
        title: 'Efficient Algorithms for Distributed Machine Learning',
        authors: 'Kumar R., Sharma A., Patel M.',
        journal: 'IEEE Transactions on Neural Networks',
        year: 2024,
        impactFactor: '8.45',
        citations: 47
      },
      {
        id: 2,
        title: 'Blockchain-Based Secure Data Sharing in Healthcare',
        authors: 'Verma A., Singh V.',
        journal: 'Journal of Medical Systems',
        year: 2023,
        impactFactor: '5.12',
        citations: 89
      },
      {
        id: 3,
        title: 'Deep Learning Approaches for Natural Language Processing',
        authors: 'Patel M., Kumar R.',
        journal: 'ACM Computing Surveys',
        year: 2023,
        impactFactor: '10.32',
        citations: 156
      },
      {
        id: 4,
        title: 'Optimizing Cloud Resource Allocation with AI',
        authors: 'Singh V., Sharma A., Verma A.',
        journal: 'IEEE Cloud Computing',
        year: 2024,
        impactFactor: '6.78',
        citations: 34
      },
      {
        id: 5,
        title: 'Graph Neural Networks for Social Network Analysis',
        authors: 'Sharma A., Kumar R.',
        journal: 'Nature Machine Intelligence',
        year: 2023,
        impactFactor: '15.46',
        citations: 203
      },
      {
        id: 6,
        title: 'Quantum Computing Applications in Cryptography',
        authors: 'Verma A., Patel M.',
        journal: 'Quantum Information Processing',
        year: 2024,
        impactFactor: '4.23',
        citations: 28
      }
    ];
    setPublications(mockPublications);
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
            Journal Publications
          </h1>
          <p className="text-slate-600">
            Faculty research publications with impact metrics and citation data
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Authors
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Journal
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Year
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Impact Factor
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
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-900 max-w-md">
                        {pub.title}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600 max-w-xs">
                        {pub.authors}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600 max-w-xs">
                        {pub.journal}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900">
                        {pub.year}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {pub.impactFactor}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">
                        {pub.citations}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 text-sm text-slate-500">
          Showing {publications.length} publications
        </div>
      </div>
    </div>
  );
}
