"use client"

import { useState, useEffect } from "react"
import { FaCalendarAlt, FaClock, FaChartLine, FaExclamationCircle } from "react-icons/fa"
import StudentLayout from "./StudentsLayout"

export default function Attendance() {
  const [attendanceData, setAttendanceData] = useState(null)
  const [selectedDate, setSelectedDate] = useState(undefined)

  useEffect(() => {
    // Simulate fetching attendance data
    const mockData = {
      overall: {
        percentage: 92,
        present: 165,
        absent: 15,
        total: 180,
        thisMonth: 85,
      },
      monthly: [
        { month: "January", present: 20, absent: 2, total: 22, percentage: 90.9 },
        { month: "December", present: 18, absent: 1, total: 19, percentage: 94.7 },
        { month: "November", present: 21, absent: 1, total: 22, percentage: 95.5 },
        { month: "October", present: 20, absent: 2, total: 22, percentage: 90.9 },
      ],
      subjects: [
        { name: "Mathematics", present: 42, absent: 3, total: 45, percentage: 93.3 },
        { name: "Physics", present: 40, absent: 4, total: 44, percentage: 90.9 },
        { name: "Chemistry", present: 41, absent: 4, total: 45, percentage: 91.1 },
        { name: "English", present: 42, absent: 4, total: 46, percentage: 91.3 },
      ],
      recentRecords: [
        { date: "2024-01-18", status: "present", subject: "Mathematics", time: "09:00 AM" },
        { date: "2024-01-17", status: "present", subject: "Physics", time: "10:00 AM" },
        { date: "2024-01-16", status: "absent", subject: "Chemistry", time: "11:00 AM" },
        { date: "2024-01-15", status: "present", subject: "English", time: "12:00 PM" },
        { date: "2024-01-14", status: "present", subject: "Mathematics", time: "09:00 AM" },
      ],
    }
    setAttendanceData(mockData)
    setSelectedDate(new Date())
  }, [])

  // Basic component replacements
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
    <h3 className="text-lg font-semibold text-gray-800">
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

  const Progress = ({ value, className = "" }) => (
    <div className={`w-full bg-gray-200 rounded-full h-2 ${className}`}>
      <div 
        className="bg-blue-600 h-2 rounded-full" 
        style={{ width: `${value}%` }}
      ></div>
    </div>
  )

  const Badge = ({ children, variant = "default" }) => {
    const variants = {
      default: "bg-green-100 text-green-800",
      destructive: "bg-red-100 text-red-800"
    }
    
    return (
      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full capitalize ${variants[variant] || variants.default}`}>
        {children}
      </span>
    )
  }

  const getStatusColor = (status) => {
    return status === "present" ? "text-green-600" : "text-red-600"
  }

  const getStatusBadge = (status) => {
    return status === "present" ? "default" : "destructive"
  }

  if (!attendanceData) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your attendance...</p>
        </div>
      </div>
    )
  }

    return (
      <StudentLayout>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Attendance</h1>
          <p className="text-gray-600">Track your attendance records</p>
        </div>
        <div className="flex items-center gap-2">
          <FaCalendarAlt className="h-5 w-5 text-blue-600" />
          <span className="text-sm text-gray-600">Academic Year 2023-24</span>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overall</p>
                <p className="text-2xl font-bold text-green-600">{attendanceData.overall.percentage}%</p>
              </div>
              <FaChartLine className="h-8 w-8 text-green-600" />
            </div>
            <Progress value={attendanceData.overall.percentage} className="mt-2" />
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Present Days</p>
                <p className="text-2xl font-bold text-blue-600">{attendanceData.overall.present}</p>
              </div>
              <FaClock className="h-8 w-8 text-blue-600" />
            </div>
            <p className="text-sm text-gray-500 mt-1">Out of {attendanceData.overall.total}</p>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Absent Days</p>
                <p className="text-2xl font-bold text-red-600">{attendanceData.overall.absent}</p>
              </div>
              <FaExclamationCircle className="h-8 w-8 text-red-600" />
            </div>
            <p className="text-sm text-gray-500 mt-1">This academic year</p>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-purple-600">{attendanceData.overall.thisMonth}%</p>
              </div>
              <FaCalendarAlt className="h-8 w-8 text-purple-600" />
            </div>
            <p className="text-sm text-gray-500 mt-1">January 2024</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Attendance */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Breakdown</CardTitle>
            <CardDescription>Your attendance percentage by month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attendanceData.monthly.map((month, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{month.month}</p>
                    <p className="text-sm text-gray-600">
                      {month.present}/{month.total} days
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{month.percentage}%</p>
                    <Progress value={month.percentage} className="w-20 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Subject-wise Attendance */}
        <Card>
          <CardHeader>
            <CardTitle>Subject-wise Attendance</CardTitle>
            <CardDescription>Attendance breakdown by subject</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attendanceData.subjects.map((subject, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{subject.name}</p>
                    <p className="text-sm text-gray-600">
                      {subject.present}/{subject.total} classes
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{subject.percentage}%</p>
                    <Progress value={subject.percentage} className="w-20 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Records */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Attendance Records</CardTitle>
          <CardDescription>Your latest attendance entries</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {attendanceData.recentRecords.map((record, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-sm font-medium">{new Date(record.date).getDate()}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(record.date).toLocaleDateString("en-US", { month: "short" })}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium">{record.subject}</p>
                    <p className="text-sm text-gray-600">{record.time}</p>
                  </div>
                </div>
                <Badge variant={getStatusBadge(record.status)}>
                  {record.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
            </div>
            </StudentLayout>
  )
}