"use client"

import { useState, useEffect } from "react"
import { FaBookOpen, FaChartLine, FaAward, FaChartBar } from "react-icons/fa"
import StudentLayout from "./StudentsLayout" 

export default function StudentGrades() {
  const [gradesData, setGradesData] = useState(null)
  const [activeTab, setActiveTab] = useState(null)

  useEffect(() => {
    // Simulate fetching grades data
    const mockData = {
      overall: {
        gpa: 8.7,
        grade: "A",
        percentage: 87,
        rank: 5,
        totalStudents: 45,
      },
      subjects: [
        {
          name: "Mathematics",
          code: "MATH101",
          teacher: "Dr. Smith",
          grades: [
            { type: "Unit Test 1", marks: 95, maxMarks: 100, date: "2024-01-15", grade: "A+" },
            { type: "Assignment 1", marks: 88, maxMarks: 100, date: "2024-01-10", grade: "A" },
            { type: "Quiz 1", marks: 92, maxMarks: 100, date: "2024-01-05", grade: "A+" },
          ],
          overall: { marks: 275, maxMarks: 300, percentage: 91.7, grade: "A+" },
        },
        {
          name: "Physics",
          code: "PHY101",
          teacher: "Prof. Johnson",
          grades: [
            { type: "Unit Test 1", marks: 85, maxMarks: 100, date: "2024-01-16", grade: "A" },
            { type: "Lab Report 1", marks: 90, maxMarks: 100, date: "2024-01-12", grade: "A+" },
            { type: "Quiz 1", marks: 88, maxMarks: 100, date: "2024-01-08", grade: "A" },
          ],
          overall: { marks: 263, maxMarks: 300, percentage: 87.7, grade: "A" },
        },
        {
          name: "Chemistry",
          code: "CHEM101",
          teacher: "Dr. Brown",
          grades: [
            { type: "Unit Test 1", marks: 90, maxMarks: 100, date: "2024-01-14", grade: "A+" },
            { type: "Lab Report 1", marks: 85, maxMarks: 100, date: "2024-01-11", grade: "A" },
            { type: "Assignment 1", marks: 92, maxMarks: 100, date: "2024-01-07", grade: "A+" },
          ],
          overall: { marks: 267, maxMarks: 300, percentage: 89, grade: "A" },
        },
        {
          name: "English",
          code: "ENG101",
          teacher: "Ms. Davis",
          grades: [
            { type: "Essay 1", marks: 82, maxMarks: 100, date: "2024-01-13", grade: "B+" },
            { type: "Quiz 1", marks: 85, maxMarks: 100, date: "2024-01-09", grade: "A" },
            { type: "Assignment 1", marks: 80, maxMarks: 100, date: "2024-01-06", grade: "B+" },
          ],
          overall: { marks: 247, maxMarks: 300, percentage: 82.3, grade: "B+" },
        },
      ],
    }
    setGradesData(mockData)
    setActiveTab(mockData.subjects[0]?.code)
  }, [])

  if (!gradesData || !activeTab) {
    return (
      <StudentLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your grades...</p>
          </div>
        </div>
      </StudentLayout>
    )
  }

  const getGradeColor = (grade) => {
    if (grade.startsWith("A")) return "text-green-600"
    if (grade.startsWith("B")) return "text-blue-600"
    if (grade.startsWith("C")) return "text-yellow-600"
    return "text-red-600"
  }

  const getGradeBadgeVariant = (grade) => {
    if (grade.startsWith("A")) return "bg-green-100 text-green-800"
    if (grade.startsWith("B")) return "bg-blue-100 text-blue-800"
    return "bg-yellow-100 text-yellow-800"
  }

  const ProgressBar = ({ value }) => {
    return (
      <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
        <div 
          className="bg-blue-600 h-2.5 rounded-full" 
          style={{ width: `${value}%` }}
        ></div>
      </div>
    )
  }

  return (
    <StudentLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Grades</h1>
            <p className="text-gray-600">Track your academic performance</p>
          </div>
          <div className="flex items-center gap-2">
            <FaBookOpen className="h-5 w-5 text-blue-600" />
            <span className="text-sm text-gray-600">Current Semester</span>
          </div>
        </div>

        {/* Overall Performance */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overall GPA</p>
                <p className="text-2xl font-bold text-blue-600">{gradesData.overall.gpa}</p>
              </div>
              <FaChartBar className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overall Grade</p>
                <p className="text-2xl font-bold text-green-600">{gradesData.overall.grade}</p>
              </div>
              <FaAward className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Percentage</p>
                <p className="text-2xl font-bold text-purple-600">{gradesData.overall.percentage}%</p>
              </div>
              <FaChartLine className="h-8 w-8 text-purple-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Class Rank</p>
                <p className="text-2xl font-bold text-orange-600">
                  {gradesData.overall.rank}/{gradesData.overall.totalStudents}
                </p>
              </div>
              <FaAward className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Subject-wise Grades */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900">Subject-wise Performance</h2>
            <p className="text-gray-600">Detailed breakdown of your grades by subject</p>
          </div>
          <div className="p-6 pt-0">
            <div className="space-y-4">
              {/* Tabs */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                {gradesData.subjects.map((subject) => (
                  <button
                    key={subject.code}
                    onClick={() => setActiveTab(subject.code)}
                    className={`text-xs py-2 px-4 rounded-md transition-colors ${
                      activeTab === subject.code 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {subject.name}
                  </button>
                ))}
              </div>

              {/* Tab Contents */}
              {gradesData.subjects.map((subject) => (
                <div 
                  key={subject.code} 
                  className={`${activeTab === subject.code ? 'block' : 'hidden'} space-y-4`}
                >
                  {/* Subject Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg shadow p-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Overall Grade</p>
                        <p className={`text-2xl font-bold ${getGradeColor(subject.overall.grade)}`}>
                          {subject.overall.grade}
                        </p>
                        <p className="text-sm text-gray-500">{subject.overall.percentage}%</p>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Total Marks</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {subject.overall.marks}/{subject.overall.maxMarks}
                        </p>
                        <ProgressBar value={subject.overall.percentage} />
                      </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Teacher</p>
                        <p className="text-lg font-medium text-gray-900">{subject.teacher}</p>
                        <p className="text-sm text-gray-500">{subject.code}</p>
                      </div>
                    </div>
                  </div>

                  {/* Individual Assessments */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Individual Assessments</h4>
                    {subject.grades.map((grade, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h5 className="font-medium">{grade.type}</h5>
                            <span className={`text-xs px-2 py-1 rounded-full ${getGradeBadgeVariant(grade.grade)}`}>
                              {grade.grade}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">
                            Date: {new Date(grade.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-gray-900">
                            {grade.marks}/{grade.maxMarks}
                          </p>
                          <p className="text-sm text-gray-600">{((grade.marks / grade.maxMarks) * 100).toFixed(1)}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </StudentLayout>
  )
}