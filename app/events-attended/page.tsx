'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import eventsData from '@/data/mock/student-events-attended.json';

interface Event {
  id: number;
  student: string;
  event_category: string;
  other_event_please_specify: string | null;
  certificate_document_proof: string;
  upload_image_photo_geotag: string | null;
  orginaldocument_name: string | null;
  attested_document_name: string | null;
  iqac_verification: string;
  remarks: string | null;
  parental_department: string | null;
  other_department: string | null;
  created_date: string;
  updated_date: string;
}

export default function EventsAttended() {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    // ✅ Normalize property name from "upload_image/photo/geotag" → upload_image_photo_geotag
    const normalizedEvents = (eventsData as any[]).map((event) => ({
      ...event,
      upload_image_photo_geotag: event["upload_image/photo/geotag"] ?? null,
    })) as Event[];

    // Take first 50 records for better performance
    setEvents(normalizedEvents.slice(0, 50));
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
            Student Events Attended
          </h1>
          <p className="text-slate-600">
            Professional development activities, conferences, and workshops attended by students
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Event Category
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Verification Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Created Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Updated Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Remarks
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {events.map((event) => (
                  <tr
                    key={event.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-900 max-w-md">
                        {event.student}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          event.event_category === 'Conference'
                            ? 'bg-purple-100 text-purple-800'
                            : event.event_category === 'Workshop'
                            ? 'bg-blue-100 text-blue-800'
                            : event.event_category === 'Seminar'
                            ? 'bg-green-100 text-green-800'
                            : event.event_category === 'FDP'
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {event.event_category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          event.iqac_verification === 'Approved'
                            ? 'bg-green-100 text-green-800'
                            : event.iqac_verification === 'Pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {event.iqac_verification}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-600">
                        {new Date(event.created_date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-600">
                        {new Date(event.updated_date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600 max-w-xs">
                        {event.remarks || 'No remarks'}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 text-sm text-slate-500">
          Showing {events.length} of {(eventsData as any[]).length} total events
        </div>
      </div>
    </div>
  );
}
