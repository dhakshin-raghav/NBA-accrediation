'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, FileText, Calendar, Users, UserRound, GraduationCap } from 'lucide-react';
import BarCourses from '@/components/charts/BarCourses';
import PiePublications from '@/components/charts/PiePublications';
import LineEvents from '@/components/charts/LineEvents';
import FacultyDesignationChart from '@/components/charts/FacultyDesignationChart';
import FacultyQualificationChart from '@/components/charts/FacultyQualificationChart';
import TeachingLoadChart from '@/components/charts/TeachingLoadChart';

import coursesData from '@/data/mock/student-online-courses.json';
import publicationsData from '@/data/mock/student-journal-publications.json';
import eventsData from '@/data/mock/student-events-attended.json';
import facultyData from '@/data/mock/faculty-master-data.json';

interface Course {
  id: number;
  student_name: string;
  department: string;
  year_of_study: string;
  name_of_the_course?: string;
  course_type?: string;
  start_date?: string;
}

interface Publication {
  id: number;
  student_name: string;
  student_department: string;
  student_year_of_study: string;
  journal_name: string;
  paper_title: string;
  date_of_publication?: string;
}

interface Event {
  id: number;
  student: string;
  event_category: string;
  created_date?: string;
  updated_date?: string;
}

interface Faculty {
  faculty_id: string;
  name: string;
  pan_no: string;
  highest_degree: string;
  university: string;
  area_of_specialization: string;
  date_of_joining: string;
  present_designation: string;
  date_designated: string;
  nature_of_association: string;
  currently_associated: boolean;
  teaching_load_percent: number;
  academic_year: string;
}

export default function Dashboard() {
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedProgram, setSelectedProgram] = useState<string>('All');

  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [filteredPublications, setFilteredPublications] = useState<Publication[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);

  const [platformData, setPlatformData] = useState<Array<{ platform: string; count: number }>>([]);
  const [journalData, setJournalData] = useState<Array<{ journal: string; count: number }>>([]);
  const [monthData, setMonthData] = useState<Array<{ month: string; count: number }>>([]);

  // Faculty data states
  const [designationData, setDesignationData] = useState<Array<{ designation: string; count: number }>>([]);
  const [qualificationData, setQualificationData] = useState<Array<{ qualification: string; count: number }>>([]);
  const [teachingLoadData, setTeachingLoadData] = useState<Array<{ load_range: string; count: number }>>([]);

  const [uniqueStudents, setUniqueStudents] = useState<number>(0);
  const [totalFaculty, setTotalFaculty] = useState<number>(0);
  const [phdQualified, setPhdQualified] = useState<number>(0);
  const [avgTeachingLoad, setAvgTeachingLoad] = useState<number>(0);

  useEffect(() => {
    let courses = coursesData as Course[];
    let publications = publicationsData as Publication[];
    let events = eventsData as Event[];

    if (selectedYear !== 'All') {
      courses = courses.filter(c => c.year_of_study === selectedYear);
      publications = publications.filter(p => p.student_year_of_study === selectedYear);
    }

    if (selectedProgram !== 'All') {
      courses = courses.filter(c => c.department === selectedProgram);
      publications = publications.filter(p => p.student_department === selectedProgram);
    }

    setFilteredCourses(courses);
    setFilteredPublications(publications);
    setFilteredEvents(events);

    const uniqueNames = new Set([
      ...courses.map(c => c.student_name),
      ...publications.map(p => p.student_name)
    ]);
    setUniqueStudents(uniqueNames.size);

    const platformCounts: Record<string, number> = {};
    courses.forEach(course => {
      const courseType = course.course_type || 'Other';
      platformCounts[courseType] = (platformCounts[courseType] || 0) + 1;
    });
    setPlatformData(
      Object.entries(platformCounts)
        .map(([platform, count]) => ({ platform, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 8)
    );

    const journalCounts: Record<string, number> = {};
    publications.forEach(pub => {
      const journal = pub.journal_name || 'Unknown';
      journalCounts[journal] = (journalCounts[journal] || 0) + 1;
    });
    setJournalData(
      Object.entries(journalCounts)
        .map(([journal, count]) => ({ journal: journal.substring(0, 30), count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 8)
    );

    const monthCounts: Record<string, number> = {
      'Jan': 0, 'Feb': 0, 'Mar': 0, 'Apr': 0, 'May': 0, 'Jun': 0,
      'Jul': 0, 'Aug': 0, 'Sep': 0, 'Oct': 0, 'Nov': 0, 'Dec': 0
    };

    events.forEach(event => {
      const dateStr = event.created_date || event.updated_date;
      if (dateStr) {
        const date = new Date(dateStr);
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const month = monthNames[date.getMonth()];
        monthCounts[month] = (monthCounts[month] || 0) + 1;
      }
    });

    setMonthData(Object.entries(monthCounts).map(([month, count]) => ({ month, count })));

    // Process faculty data
    const faculty = facultyData as Faculty[];
    setTotalFaculty(faculty.length);
    setPhdQualified(faculty.filter(f => f.highest_degree.includes('Ph.D')).length);
    setAvgTeachingLoad(Math.round(faculty.reduce((sum, f) => sum + f.teaching_load_percent, 0) / faculty.length));

    // Faculty designation data
    const designationCounts: Record<string, number> = {};
    faculty.forEach(f => {
      designationCounts[f.present_designation] = (designationCounts[f.present_designation] || 0) + 1;
    });
    setDesignationData(
      Object.entries(designationCounts)
        .map(([designation, count]) => ({ designation, count }))
        .sort((a, b) => b.count - a.count)
    );

    // Faculty qualification data
    const qualificationCounts: Record<string, number> = {};
    faculty.forEach(f => {
      const qualification = f.highest_degree.includes('Ph.D') ? 'Ph.D' : 
                           f.highest_degree.includes('M.Tech') ? 'M.Tech' : 
                           'Other';
      qualificationCounts[qualification] = (qualificationCounts[qualification] || 0) + 1;
    });
    setQualificationData(
      Object.entries(qualificationCounts)
        .map(([qualification, count]) => ({ qualification, count }))
        .sort((a, b) => b.count - a.count)
    );

    // Teaching load data
    const loadRanges: Record<string, number> = {
      '60-70%': 0,
      '71-80%': 0,
      '81-90%': 0,
      '91-100%': 0
    };
    faculty.forEach(f => {
      const load = f.teaching_load_percent;
      if (load >= 60 && load <= 70) loadRanges['60-70%']++;
      else if (load >= 71 && load <= 80) loadRanges['71-80%']++;
      else if (load >= 81 && load <= 90) loadRanges['81-90%']++;
      else if (load >= 91 && load <= 100) loadRanges['91-100%']++;
    });
    setTeachingLoadData(
      Object.entries(loadRanges)
        .map(([load_range, count]) => ({ load_range, count }))
        .filter(item => item.count > 0)
    );
  }, [selectedYear, selectedProgram]);

  const academicYears = ['All', 'First', 'Second', 'Third', 'Fourth'];
  const programs = ['All', 'Biotechnology', 'Food Technology', 'Information Technology', 'Computer Science and Engineering'];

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
            Analytics Dashboard
          </h1>
          <p className="text-slate-600">
            Comprehensive view of student activities and achievements
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <label htmlFor="year" className="block text-sm font-medium text-slate-700 mb-2">
              Academic Year
            </label>
            <select
              id="year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              {academicYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label htmlFor="program" className="block text-sm font-medium text-slate-700 mb-2">
              Program
            </label>
            <select
              id="program"
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              {programs.map((program) => (
                <option key={program} value={program}>
                  {program}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Total Students</p>
                <p className="text-3xl font-bold text-slate-900">{uniqueStudents}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Online Courses</p>
                <p className="text-3xl font-bold text-slate-900">{filteredCourses.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Publications</p>
                <p className="text-3xl font-bold text-slate-900">{filteredPublications.length}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Events Attended</p>
                <p className="text-3xl font-bold text-slate-900">{filteredEvents.length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Faculty Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Total Faculty</p>
                <p className="text-3xl font-bold text-slate-900">{totalFaculty}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <UserRound className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Ph.D. Qualified</p>
                <p className="text-3xl font-bold text-slate-900">{Math.round((phdQualified / totalFaculty) * 100)}%</p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Avg Teaching Load</p>
                <p className="text-3xl font-bold text-slate-900">{avgTeachingLoad}%</p>
              </div>
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-teal-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Courses by Type a
            </h2>
            {platformData.length > 0 ? (
              <BarCourses data={platformData} />
            ) : (
              <div className="h-80 flex items-center justify-center text-slate-500">
                No data available
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Publications by Journal
            </h2>
            {journalData.length > 0 ? (
              <PiePublications data={journalData} />
            ) : (
              <div className="h-80 flex items-center justify-center text-slate-500">
                No data available
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Events Attended Over Time
            </h2>
            {monthData.length > 0 ? (
              <LineEvents data={monthData} />
            ) : (
              <div className="h-80 flex items-center justify-center text-slate-500">
                No data available
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Faculty by Designation
            </h2>
            {designationData.length > 0 ? (
              <FacultyDesignationChart data={designationData} />
            ) : (
              <div className="h-80 flex items-center justify-center text-slate-500">
                No data available
              </div>
            )}
          </div>
        </div>

        {/* Faculty Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Faculty Qualifications
            </h2>
            {qualificationData.length > 0 ? (
              <FacultyQualificationChart data={qualificationData} />
            ) : (
              <div className="h-80 flex items-center justify-center text-slate-500">
                No data available
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Teaching Load Distribution
            </h2>
            {teachingLoadData.length > 0 ? (
              <TeachingLoadChart data={teachingLoadData} />
            ) : (
              <div className="h-80 flex items-center justify-center text-slate-500">
                No data available
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
