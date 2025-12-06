import { useState } from "react";
import {
  FaUsers,
  FaGraduationCap,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaChartLine,
  FaExclamationTriangle,
  FaChartBar,
  FaFileAlt,
  FaPlus,
  FaEye,
  FaArrowRight,
} from "react-icons/fa";
import { format } from "date-fns";
import { DashboardLayout } from "./DashboardLayout";

// Mock data for dashboard
const todayStats = {
  students: {
    total: 1247,
    present: 1089,
    absent: 98,
    late: 60,
    percentage: 87.3,
  },
  teachers: {
    total: 87,
    present: 83,
    absent: 2,
    late: 2,
    percentage: 95.4,
  },
};

const recentAlerts = [
  {
    id: 1,
    type: "warning",
    title: "Low Attendance Alert",
    message: "Class 8-B has attendance below 80% for the past 3 days",
    time: "2 hours ago",
  },
  {
    id: 2,
    type: "info",
    title: "Teacher Absence",
    message: "Dr. Sarah Johnson is on medical leave for 3 days",
    time: "4 hours ago",
  },
  {
    id: 3,
    type: "warning",
    title: "Attendance Pattern",
    message: "15 students have been consistently late this week",
    time: "1 day ago",
  },
];

const classAttendanceToday = [
  { class: "10-A", present: 28, total: 30, percentage: 93.3, status: "excellent" },
  { class: "10-B", present: 24, total: 28, percentage: 85.7, status: "good" },
  { class: "9-A", present: 30, total: 32, percentage: 93.8, status: "excellent" },
  { class: "9-B", present: 23, total: 29, percentage: 79.3, status: "poor" },
  { class: "8-A", present: 27, total: 31, percentage: 87.1, status: "good" },
  { class: "8-B", present: 21, total: 27, percentage: 77.8, status: "poor" },
];

const departmentAttendanceToday = [
  { department: "Mathematics", present: 8, total: 8, percentage: 100, status: "excellent" },
  { department: "English", present: 5, total: 6, percentage: 83.3, status: "good" },
  { department: "Science", present: 9, total: 10, percentage: 90, status: "excellent" },
  { department: "History", present: 5, total: 5, percentage: 100, status: "excellent" },
  { department: "Physical Education", present: 2, total: 3, percentage: 66.7, status: "poor" },
];

const weeklyTrend = [
  { day: "Mon", students: 89.2, teachers: 96.5 },
  { day: "Tue", students: 87.8, teachers: 94.2 },
  { day: "Wed", students: 85.4, teachers: 95.8 },
  { day: "Thu", students: 88.1, teachers: 97.1 },
  { day: "Fri", students: 87.3, teachers: 95.4 },
];

const AttendanceDashboard = () => {
  const [selectedView, setSelectedView] = useState("today");

  const getStatusColor = (status) => {
    switch (status) {
      case "excellent":
        return "bg-green-100 text-green-800 border-green-200";
      case "good":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "poor":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case "warning":
        return <FaExclamationTriangle className="h-4 w-4 text-yellow-600" />;
      case "info":
        return <FaCheckCircle className="h-4 w-4 text-blue-600" />;
      case "error":
        return <FaTimesCircle className="h-4 w-4 text-red-600" />;
      default:
        return <FaCheckCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const ProgressBar = ({ value }) => {
    return (
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Attendance Dashboard</h1>
            <p className="text-gray-600">
              Overview of today's attendance - {format(new Date(), "EEEE, MMMM d, yyyy")}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/attendance/reports"
              className="flex items-center px-4 py-2 border rounded-md text-sm font-medium"
            >
              <FaChartBar className="h-4 w-4 mr-2" />
              View Reports
            </a>
            <a
              href="/attendance/students"
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium"
            >
              <FaPlus className="h-4 w-4 mr-2" />
              Mark Attendance
            </a>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Students Present</p>
                <p className="text-3xl font-bold text-gray-900">{todayStats.students.present}</p>
                <p className="text-sm text-gray-500">
                  {todayStats.students.percentage}% of {todayStats.students.total}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FaGraduationCap className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <ProgressBar value={todayStats.students.percentage} />
            </div>
          </div>

          <div className="p-6 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Teachers Present</p>
                <p className="text-3xl font-bold text-gray-900">{todayStats.teachers.present}</p>
                <p className="text-sm text-gray-500">
                  {todayStats.teachers.percentage}% of {todayStats.teachers.total}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <FaUsers className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4">
              <ProgressBar value={todayStats.teachers.percentage} />
            </div>
          </div>

          <div className="p-6 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Students Absent</p>
                <p className="text-3xl font-bold text-red-600">{todayStats.students.absent}</p>
                <div className="flex items-center gap-1 mt-1">
                  <FaChartLine className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600">-12 from yesterday</span>
                </div>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <FaTimesCircle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="p-6 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Late Arrivals</p>
                <p className="text-3xl font-bold text-yellow-600">{todayStats.students.late}</p>
                <div className="flex items-center gap-1 mt-1">
                  <FaChartLine className="h-4 w-4 text-red-600" />
                  <span className="text-sm text-red-600">+8 from yesterday</span>
                </div>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <FaClock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="border rounded-lg shadow-sm">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Quick Actions</h2>
            <p className="text-sm text-gray-600">Fast access to common attendance tasks</p>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href="/attendance/students"
                className="h-20 border rounded-md flex flex-col items-center justify-center gap-2 hover:bg-gray-50"
              >
                <FaGraduationCap className="h-5 w-5" />
                <span className="text-sm">Mark Student Attendance</span>
              </a>
              <a
                href="/attendance/teachers"
                className="h-20 border rounded-md flex flex-col items-center justify-center gap-2 hover:bg-gray-50"
              >
                <FaUsers className="h-5 w-5" />
                <span className="text-sm">Mark Teacher Attendance</span>
              </a>
              <a
                href="/attendance/reports"
                className="h-20 border rounded-md flex flex-col items-center justify-center gap-2 hover:bg-gray-50"
              >
                <FaChartBar className="h-5 w-5" />
                <span className="text-sm">View Reports</span>
              </a>
              <button className="h-20 border rounded-md flex flex-col items-center justify-center gap-2 hover:bg-gray-50">
                <FaFileAlt className="h-5 w-5" />
                <span className="text-sm">Export Data</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Class-wise Attendance */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Class-wise Attendance</h2>
                  <p className="text-sm text-gray-600">Today's attendance by class</p>
                </div>
                <a
                  href="/attendance/students"
                  className="flex items-center text-sm px-3 py-1 border rounded-md hover:bg-gray-50"
                >
                  <FaEye className="h-4 w-4 mr-2" />
                  View All
                </a>
              </div>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                {classAttendanceToday.map((classData) => (
                  <div
                    key={classData.class}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FaGraduationCap className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">Class {classData.class}</h3>
                        <p className="text-sm text-gray-600">
                          {classData.present}/{classData.total} students
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">{classData.percentage.toFixed(1)}%</p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(classData.status)}`}
                      >
                        {classData.status === "excellent"
                          ? "Excellent"
                          : classData.status === "good"
                          ? "Good"
                          : "Poor"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Department-wise Attendance */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Department-wise Attendance</h2>
                  <p className="text-sm text-gray-600">Today's teacher attendance by department</p>
                </div>
                <a
                  href="/attendance/teachers"
                  className="flex items-center text-sm px-3 py-1 border rounded-md hover:bg-gray-50"
                >
                  <FaEye className="h-4 w-4 mr-2" />
                  View All
                </a>
              </div>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                {departmentAttendanceToday.map((deptData) => (
                  <div
                    key={deptData.department}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <FaUsers className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{deptData.department}</h3>
                        <p className="text-sm text-gray-600">
                          {deptData.present}/{deptData.total} teachers
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">{deptData.percentage.toFixed(1)}%</p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(deptData.status)}`}
                      >
                        {deptData.status === "excellent"
                          ? "Excellent"
                          : deptData.status === "good"
                          ? "Good"
                          : "Poor"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Trend */}
        <div className="border rounded-lg shadow-sm">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Weekly Attendance Trend</h2>
            <p className="text-sm text-gray-600">Attendance patterns for the current week</p>
          </div>
          <div className="p-4">
            <div className="space-y-4">
              {weeklyTrend.map((dayData) => (
                <div key={dayData.day} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{dayData.day}</span>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-blue-600">Students: {dayData.students}%</span>
                      <span className="text-green-600">Teachers: {dayData.teachers}%</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <ProgressBar value={dayData.students} />
                      <span className="text-xs text-gray-500">Students</span>
                    </div>
                    <div className="space-y-1">
                      <ProgressBar value={dayData.teachers} />
                      <span className="text-xs text-gray-500">Teachers</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts and Notifications */}
        <div className="border rounded-lg shadow-sm">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Recent Alerts</h2>
            <p className="text-sm text-gray-600">Important attendance notifications and alerts</p>
          </div>
          <div className="p-4">
            <div className="space-y-4">
              {recentAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 border rounded-lg   border-l-gray-500 border-l-4 ${
                    alert.type === "warning" ? "border-l-4 border-l-yellow-500" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{alert.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-2">{alert.time}</p>
                    </div>
                    <button className="p-1 text-gray-500 hover:text-gray-700">
                      <FaArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AttendanceDashboard;