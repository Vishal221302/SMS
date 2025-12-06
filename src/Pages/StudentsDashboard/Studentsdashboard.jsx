"use client"

import { useState, useEffect } from "react"
import { FaBookOpen, FaCalendarAlt, FaCreditCard, FaChartLine, FaClock, FaBell, FaAward, FaExclamationCircle } from "react-icons/fa"
import StudentLayout from "./StudentsLayout"

export default function StudentDashboard() {
  const [studentData, setStudentData] = useState(null)

  useEffect(() => {
    // Simulate fetching student data
    const mockData = {
      name: "John Doe",
      studentId: "STU001",
      class: "10th Grade",
      section: "A",
      rollNumber: "15",
      attendance: {
        percentage: 92,
        present: 165,
        total: 180,
        thisMonth: 85,
      },
      grades: {
        overall: "A",
        gpa: 8.7,
        subjects: [
          { name: "Mathematics", grade: "A+", marks: 95 },
          { name: "Physics", grade: "A", marks: 88 },
          { name: "Chemistry", grade: "A", marks: 90 },
          { name: "English", grade: "B+", marks: 82 },
        ],
      },
      fees: {
        total: 25000,
        paid: 20000,
        pending: 5000,
        dueDate: "2024-02-15",
        status: "pending",
      },
      upcomingEvents: [
        { title: "Mathematics Test", date: "2024-01-20", type: "exam" },
        { title: "Science Fair", date: "2024-01-25", type: "event" },
        { title: "Parent-Teacher Meeting", date: "2024-01-30", type: "meeting" },
      ],
      recentNotices: [
        {
          title: "Winter Break Schedule",
          date: "2024-01-15",
          priority: "high",
          excerpt: "School will remain closed from Feb 1-7 for winter break...",
        },
        {
          title: "Library Book Return Reminder",
          date: "2024-01-14",
          priority: "medium",
          excerpt: "Please return all borrowed books by January 25th...",
        },
      ],
    }
    setStudentData(mockData)
  }, [])

  if (!studentData) {
      return (
        <StudentLayout>
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
              </div>
              </StudentLayout>
    )
  }

  // Progress bar component since we're not using the UI framework
  const ProgressBar = ({ value }) => (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div 
        className="bg-blue-600 h-2.5 rounded-full" 
        style={{ width: `${value}%` }}
      ></div>
    </div>
  )

  // Card components
  const Card = ({ children, className = "" }) => (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden ${className}`}>
      {children}
    </div>
  )

  const CardHeader = ({ children }) => (
    <div className="border-b border-gray-200 px-6 py-4">
      {children}
    </div>
  )

  const CardTitle = ({ children }) => (
    <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
      {children}
    </h3>
  )

  const CardDescription = ({ children }) => (
    <p className="text-sm text-gray-500 mt-1">
      {children}
    </p>
  )

  const CardContent = ({ children }) => (
    <div className="p-6">
      {children}
    </div>
  )

  // Badge component
  const Badge = ({ children, variant = "default" }) => {
    const variants = {
      default: "bg-blue-100 text-blue-800",
      secondary: "bg-gray-100 text-gray-800",
      destructive: "bg-red-100 text-red-800",
      outline: "bg-white border border-gray-300 text-gray-800"
    }
    
    return (
      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${variants[variant] || variants.default}`}>
        {children}
      </span>
    )
  }

  // Button component
  const Button = ({ children, variant = "default", className = "", ...props }) => {
    const variants = {
      default: "bg-blue-600 hover:bg-blue-700 text-white",
      outline: "bg-white border border-gray-300 hover:bg-gray-50 text-gray-700",
      destructive: "bg-red-600 hover:bg-red-700 text-white"
    }
    
    return (
      <button
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${variants[variant] || variants.default} ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  }

    return (
      <StudentLayout>
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold">Welcome back, {studentData.name}!</h1>
        <p className="text-blue-100 mt-1">
          {studentData.class} - Section {studentData.section} | Roll No: {studentData.rollNumber}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Attendance</p>
                <p className="text-2xl font-bold text-green-600">{studentData.attendance.percentage}%</p>
              </div>
              <FaCalendarAlt className="h-8 w-8 text-green-600" />
            </div>
            <ProgressBar value={studentData.attendance.percentage} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overall Grade</p>
                <p className="text-2xl font-bold text-blue-600">{studentData.grades.overall}</p>
              </div>
              <FaAward className="h-8 w-8 text-blue-600" />
            </div>
            <p className="text-sm text-gray-500 mt-1">GPA: {studentData.grades.gpa}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Fee Status</p>
                <p className="text-2xl font-bold text-orange-600">₹{studentData.fees.pending}</p>
              </div>
              <FaCreditCard className="h-8 w-8 text-orange-600" />
            </div>
            <p className="text-sm text-gray-500 mt-1">Pending</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-purple-600">{studentData.attendance.thisMonth}%</p>
              </div>
              <FaChartLine className="h-8 w-8 text-purple-600" />
            </div>
            <p className="text-sm text-gray-500 mt-1">Attendance</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Grades */}
        <Card>
          <CardHeader>
            <CardTitle>
              <FaBookOpen className="h-5 w-5" />
              Recent Grades
            </CardTitle>
            <CardDescription>Your latest subject performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentData.grades.subjects.map((subject, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{subject.name}</p>
                    <p className="text-sm text-gray-600">{subject.marks}/100</p>
                  </div>
                  <Badge
                    variant={
                      subject.grade.startsWith("A")
                        ? "default"
                        : subject.grade.startsWith("B")
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {subject.grade}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Grades
            </Button>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle>
              <FaClock className="h-5 w-5" />
              Upcoming Events
            </CardTitle>
            <CardDescription>Important dates and deadlines</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentData.upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{event.title}</p>
                    <p className="text-sm text-gray-600">{new Date(event.date).toLocaleDateString()}</p>
                  </div>
                  <Badge
                    variant={event.type === "exam" ? "destructive" : event.type === "event" ? "default" : "secondary"}
                  >
                    {event.type}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View Calendar
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Fee Status & Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fee Status */}
        <Card>
          <CardHeader>
            <CardTitle>
              <FaCreditCard className="h-5 w-5" />
              Fee Status
            </CardTitle>
            <CardDescription>Your payment information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Fee</span>
                <span className="font-medium">₹{studentData.fees.total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Paid</span>
                <span className="font-medium text-green-600">₹{studentData.fees.paid.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Pending</span>
                <span className="font-medium text-orange-600">₹{studentData.fees.pending.toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t">
                <div className="flex items-center gap-2 text-sm text-orange-600">
                  <FaExclamationCircle className="h-4 w-4" />
                  Due Date: {new Date(studentData.fees.dueDate).toLocaleDateString()}
                </div>
              </div>
              <Button className="w-full">Pay Now</Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Notices */}
        <Card>
          <CardHeader>
            <CardTitle>
              <FaBell className="h-5 w-5" />
              Recent Notices
            </CardTitle>
            <CardDescription>Important announcements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentData.recentNotices.map((notice, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm">{notice.title}</h4>
                    <Badge
                      variant={
                        notice.priority === "high"
                          ? "destructive"
                          : notice.priority === "medium"
                            ? "default"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {notice.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{notice.excerpt}</p>
                  <p className="text-xs text-gray-500">{new Date(notice.date).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Notices
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
    </StudentLayout>
  )
}