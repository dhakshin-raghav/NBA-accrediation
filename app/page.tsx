import Link from 'next/link';
import { BookOpen, FileText, Calendar, BarChart3, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl mb-4">
            NBA SAR Demo UI
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            An intelligent software system for automating and assisting faculty in preparing the NBA Self-Assessment Report (SAR).
            Connect to institutional data sources, aggregate metrics, and generate interactive dashboards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          <Link href="/dashboard">
            <div className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8 cursor-pointer border border-slate-200 hover:border-slate-300">
              <div className="flex items-center justify-center w-14 h-14 bg-purple-100 rounded-lg mb-6 group-hover:bg-purple-200 transition-colors">
                <BarChart3 className="w-7 h-7 text-purple-600" />
              </div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">
                Analytics Dashboard
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Comprehensive analytics and visualizations of student activities and achievements.
              </p>
            </div>
          </Link>

          <Link href="/faculty">
            <div className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8 cursor-pointer border border-slate-200 hover:border-slate-300">
              <div className="flex items-center justify-center w-14 h-14 bg-orange-100 rounded-lg mb-6 group-hover:bg-orange-200 transition-colors">
                <Users className="w-7 h-7 text-orange-600" />
              </div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">
                Faculty Data
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                View and manage faculty information, qualifications, and teaching assignments.
              </p>
            </div>
          </Link>

          <Link href="/online-courses">
            <div className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8 cursor-pointer border border-slate-200 hover:border-slate-300">
              <div className="flex items-center justify-center w-14 h-14 bg-blue-100 rounded-lg mb-6 group-hover:bg-blue-200 transition-colors">
                <BookOpen className="w-7 h-7 text-blue-600" />
              </div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">
                Online Courses
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                View student online course enrollments, progress, and completion statistics.
              </p>
            </div>
          </Link>

          <Link href="/journal-publications">
            <div className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8 cursor-pointer border border-slate-200 hover:border-slate-300">
              <div className="flex items-center justify-center w-14 h-14 bg-green-100 rounded-lg mb-6 group-hover:bg-green-200 transition-colors">
                <FileText className="w-7 h-7 text-green-600" />
              </div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">
                Journal Publications
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Track student research publications, citations, and impact metrics.
              </p>
            </div>
          </Link>

          <Link href="/events-attended">
            <div className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8 cursor-pointer border border-slate-200 hover:border-slate-300">
              <div className="flex items-center justify-center w-14 h-14 bg-amber-100 rounded-lg mb-6 group-hover:bg-amber-200 transition-colors">
                <Calendar className="w-7 h-7 text-amber-600" />
              </div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">
                Events Attended
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Track student participation in professional development activities and events.
              </p>
            </div>
          </Link>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-slate-500">
            Data sources: CAMPS • BIP • EMS • BIT Wiki
          </p>
        </div>
      </div>
    </div>
  );
}
