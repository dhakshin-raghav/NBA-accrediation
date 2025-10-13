'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface Course {
  id: number;
  courseName: string;
  platform: string;
  instructor: string;
  enrollments: number;
  completionRate: string;
  duration: string;
}

export default function OnlineCourses() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    const mockCourses: Course[] = [
      {
        id: 1,
        courseName: 'Machine Learning Fundamentals',
        platform: 'Coursera',
        instructor: 'Dr. Rajesh Kumar',
        enrollments: 142,
        completionRate: '87%',
        duration: '8 weeks'
      },
      {
        id: 2,
        courseName: 'Advanced Data Structures',
        platform: 'NPTEL',
        instructor: 'Prof. Anita Sharma',
        enrollments: 98,
        completionRate: '92%',
        duration: '12 weeks'
      },
      {
        id: 3,
        courseName: 'Cloud Computing with AWS',
        platform: 'edX',
        instructor: 'Dr. Vikram Singh',
        enrollments: 76,
        completionRate: '78%',
        duration: '6 weeks'
      },
      {
        id: 4,
        courseName: 'Deep Learning Specialization',
        platform: 'Coursera',
        instructor: 'Prof. Meena Patel',
        enrollments: 134,
        completionRate: '84%',
        duration: '16 weeks'
      },
      {
        id: 5,
        courseName: 'Blockchain Technology',
        platform: 'Udacity',
        instructor: 'Dr. Arun Verma',
        enrollments: 63,
        completionRate: '81%',
        duration: '10 weeks'
      }
    ];
    setCourses(mockCourses);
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
            Online Courses
          </h1>
          <p className="text-slate-600">
            Faculty-led online courses with enrollment and completion statistics
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Course Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Platform
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Instructor
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Enrollments
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Completion Rate
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Duration
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {courses.map((course) => (
                  <tr
                    key={course.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">
                        {course.courseName}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-600">
                        {course.platform}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-600">
                        {course.instructor}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900">
                        {course.enrollments}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {course.completionRate}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                      {course.duration}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 text-sm text-slate-500">
          Showing {courses.length} courses
        </div>
      </div>
    </div>
  );
}
