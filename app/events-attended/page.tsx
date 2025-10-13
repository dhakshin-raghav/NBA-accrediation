'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface Event {
  id: number;
  eventName: string;
  type: string;
  faculty: string;
  location: string;
  date: string;
  duration: string;
}

export default function EventsAttended() {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const mockEvents: Event[] = [
      {
        id: 1,
        eventName: 'International Conference on Machine Learning (ICML 2024)',
        type: 'Conference',
        faculty: 'Dr. Rajesh Kumar',
        location: 'Vienna, Austria',
        date: 'Jul 21-27, 2024',
        duration: '7 days'
      },
      {
        id: 2,
        eventName: 'Workshop on AI Ethics and Governance',
        type: 'Workshop',
        faculty: 'Prof. Anita Sharma',
        location: 'Bangalore, India',
        date: 'Aug 15-16, 2024',
        duration: '2 days'
      },
      {
        id: 3,
        eventName: 'IEEE Cloud Computing Summit',
        type: 'Conference',
        faculty: 'Dr. Vikram Singh',
        location: 'San Francisco, USA',
        date: 'Sep 10-13, 2024',
        duration: '4 days'
      },
      {
        id: 4,
        eventName: 'Faculty Development Program on Deep Learning',
        type: 'FDP',
        faculty: 'Prof. Meena Patel',
        location: 'IIT Delhi, India',
        date: 'Jun 5-9, 2024',
        duration: '5 days'
      },
      {
        id: 5,
        eventName: 'Blockchain Technology and Applications Seminar',
        type: 'Seminar',
        faculty: 'Dr. Arun Verma',
        location: 'Mumbai, India',
        date: 'May 20, 2024',
        duration: '1 day'
      },
      {
        id: 6,
        eventName: 'ACM SIGCHI Conference on Human Factors',
        type: 'Conference',
        faculty: 'Prof. Anita Sharma',
        location: 'Honolulu, USA',
        date: 'Apr 27 - May 2, 2024',
        duration: '6 days'
      },
      {
        id: 7,
        eventName: 'Data Science and Analytics Workshop',
        type: 'Workshop',
        faculty: 'Dr. Rajesh Kumar',
        location: 'Pune, India',
        date: 'Oct 8-9, 2024',
        duration: '2 days'
      }
    ];
    setEvents(mockEvents);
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
            Events Attended
          </h1>
          <p className="text-slate-600">
            Professional development activities, conferences, and workshops attended by faculty
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Event Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Faculty
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Duration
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
                        {event.eventName}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        event.type === 'Conference'
                          ? 'bg-purple-100 text-purple-800'
                          : event.type === 'Workshop'
                          ? 'bg-blue-100 text-blue-800'
                          : event.type === 'FDP'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {event.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-600">
                        {event.faculty}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-600">
                        {event.location}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900">
                        {event.date}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                      {event.duration}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 text-sm text-slate-500">
          Showing {events.length} events
        </div>
      </div>
    </div>
  );
}
