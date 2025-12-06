import { useState } from "react";
import { 
  FiDownload, 
  FiTrendingUp, 
  FiTrendingDown, 
  FiUsers, 
  FiBookOpen, 
  FiBarChart2, 
  FiPieChart, 
  FiFileText,
  FiFilter
} from "react-icons/fi";
import { DashboardLayout } from "./DashboardLayout";

// Mock data for reports
const mockStudentAttendance = [
  { month: "Jan", present: 85, absent: 10, late: 5, total: 100 },
  { month: "Feb", present: 88, absent: 8, late: 4, total: 100 },
  { month: "Mar", present: 82, absent: 12, late: 6, total: 100 },
  { month: "Apr", present: 90, absent: 7, late: 3, total: 100 },
  { month: "May", present: 87, absent: 9, late: 4, total: 100 },
  { month: "Jun", present: 89, absent: 8, late: 3, total: 100 },
];

const mockTeacherAttendance = [
  { month: "Jan", present: 95, absent: 3, late: 2, total: 100 },
  { month: "Feb", present: 97, absent: 2, late: 1, total: 100 },
  { month: "Mar", present: 93, absent: 4, late: 3, total: 100 },
  { month: "Apr", present: 98, absent: 1, late: 1, total: 100 },
  { month: "May", present: 96, absent: 2, late: 2, total: 100 },
  { month: "Jun", present: 94, absent: 3, late: 3, total: 100 },
];

const mockClassWiseData = [
  { class: "10-A", students: 30, avgAttendance: 88.5, trend: "up" },
  { class: "10-B", students: 28, avgAttendance: 85.2, trend: "down" },
  { class: "9-A", students: 32, avgAttendance: 90.1, trend: "up" },
  { class: "9-B", students: 29, avgAttendance: 87.8, trend: "up" },
  { class: "8-A", students: 31, avgAttendance: 86.4, trend: "down" },
  { class: "8-B", students: 27, avgAttendance: 89.3, trend: "up" },
];

const mockDepartmentData = [
  { department: "Mathematics", teachers: 8, avgAttendance: 96.2, trend: "up" },
  { department: "English", teachers: 6, avgAttendance: 94.8, trend: "down" },
  { department: "Science", teachers: 10, avgAttendance: 97.1, trend: "up" },
  { department: "History", teachers: 5, avgAttendance: 95.5, trend: "up" },
  { department: "Physical Education", teachers: 3, avgAttendance: 98.2, trend: "up" },
];

const years = ["2024", "2023", "2022"];
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const AttendanceReports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");
  const [selectedYear, setSelectedYear] = useState("2024");
  const [selectedMonth, setSelectedMonth] = useState(new Date().toLocaleString('default', { month: 'long' }));
  const [reportType, setReportType] = useState("overview");
  const [activeTab, setActiveTab] = useState("students");

  const exportReport = (format) => {
    console.log(`Exporting report in ${format} format`);
    alert(`Report exported in ${format} format!`);
  };

  const calculateTrend = (current, previous) => {
    const change = ((current - previous) / previous) * 100;
    return {
      value: Math.abs(change).toFixed(1),
      direction: change >= 0 ? "up" : "down",
      color: change >= 0 ? "text-green-600" : "text-red-600",
    };
  };

  const ProgressBar = ({ value }) => (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div 
        className="bg-blue-600 h-2 rounded-full" 
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );

  return (
    <DashboardLayout>
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Attendance Reports</h1>
          <p className="text-gray-600">Comprehensive attendance analytics and reports</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => exportReport("PDF")}
            className="flex items-center px-3 py-2 border rounded-md text-sm font-medium"
          >
            <FiDownload className="h-4 w-4 mr-2" />
            Export PDF
          </button>
          <button 
            onClick={() => exportReport("Excel")}
            className="flex items-center px-3 py-2 border rounded-md text-sm font-medium"
          >
            <FiDownload className="h-4 w-4 mr-2" />
            Export Excel
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <FiFilter className="h-5 w-5" />
            Report Filters
          </h2>
          <p className="text-gray-600">Configure report parameters and date ranges</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Report Period</label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full px-3 py-2 border rounded-md text-sm"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-3 py-2 border rounded-md text-sm"
            >
              {years.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {selectedPeriod === "monthly" && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Month</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-sm"
              >
                {months.map((month) => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-3 py-2 border rounded-md text-sm"
            >
              <option value="overview">Overview</option>
              <option value="detailed">Detailed</option>
              <option value="comparative">Comparative</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Student Attendance</p>
              <p className="text-3xl font-bold text-gray-900">87.2%</p>
              <div className="flex items-center gap-1 mt-1">
                <FiTrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-600">+2.1% from last month</span>
              </div>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <FiBookOpen className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Teacher Attendance</p>
              <p className="text-3xl font-bold text-gray-900">95.8%</p>
              <div className="flex items-center gap-1 mt-1">
                <FiTrendingDown className="h-4 w-4 text-red-600" />
                <span className="text-sm text-red-600">-0.5% from last month</span>
              </div>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <FiUsers className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-3xl font-bold text-gray-900">1,247</p>
              <div className="flex items-center gap-1 mt-1">
                <FiTrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-600">+15 new admissions</span>
              </div>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <FiBarChart2 className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Teachers</p>
              <p className="text-3xl font-bold text-gray-900">87</p>
              <div className="flex items-center gap-1 mt-1">
                <FiTrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-600">+3 new hires</span>
              </div>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <FiPieChart className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b">
        <button
          onClick={() => setActiveTab("students")}
          className={`px-4 py-2 font-medium ${activeTab === "students" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-600"}`}
        >
          Student Reports
        </button>
        <button
          onClick={() => setActiveTab("teachers")}
          className={`px-4 py-2 font-medium ${activeTab === "teachers" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-600"}`}
        >
          Teacher Reports
        </button>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === "students" && (
          <>
            {/* Monthly Trend Chart */}
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-900">Student Attendance Trends</h3>
                <p className="text-gray-600">Monthly attendance patterns for the current academic year</p>
              </div>
              <div className="space-y-4">
                {mockStudentAttendance.map((data) => (
                  <div key={data.month} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{data.month} 2024</span>
                      <span className="text-sm text-gray-600">{data.present}% Present</span>
                    </div>
                    <div className="space-y-1">
                      <ProgressBar value={data.present} />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Present: {data.present}%</span>
                        <span>Absent: {data.absent}%</span>
                        <span>Late: {data.late}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Class-wise Performance */}
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-900">Class-wise Attendance</h3>
                <p className="text-gray-600">
                  Attendance performance by class for {selectedMonth} {selectedYear}
                </p>
              </div>
              <div className="space-y-4">
                {mockClassWiseData.map((classData) => (
                  <div key={classData.class} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FiBookOpen className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">Class {classData.class}</h3>
                        <p className="text-sm text-gray-600">{classData.students} students</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">{classData.avgAttendance}%</p>
                        <div className="flex items-center gap-1">
                          {classData.trend === "up" ? (
                            <FiTrendingUp className="h-4 w-4 text-green-600" />
                          ) : (
                            <FiTrendingDown className="h-4 w-4 text-red-600" />
                          )}
                          <span className={`text-sm ${classData.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                            {classData.trend === "up" ? "Good" : "Needs Attention"}
                          </span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        classData.avgAttendance >= 90
                          ? "bg-green-100 text-green-800"
                          : classData.avgAttendance >= 80
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}>
                        {classData.avgAttendance >= 90
                          ? "Excellent"
                          : classData.avgAttendance >= 80
                            ? "Good"
                            : "Poor"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === "teachers" && (
          <>
            {/* Monthly Trend Chart */}
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-900">Teacher Attendance Trends</h3>
                <p className="text-gray-600">Monthly attendance patterns for teaching staff</p>
              </div>
              <div className="space-y-4">
                {mockTeacherAttendance.map((data) => (
                  <div key={data.month} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{data.month} 2024</span>
                      <span className="text-sm text-gray-600">{data.present}% Present</span>
                    </div>
                    <div className="space-y-1">
                      <ProgressBar value={data.present} />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Present: {data.present}%</span>
                        <span>Absent: {data.absent}%</span>
                        <span>Late: {data.late}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Department-wise Performance */}
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-900">Department-wise Attendance</h3>
                <p className="text-gray-600">
                  Attendance performance by department for {selectedMonth} {selectedYear}
                </p>
              </div>
              <div className="space-y-4">
                {mockDepartmentData.map((deptData) => (
                  <div key={deptData.department} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <FiUsers className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{deptData.department}</h3>
                        <p className="text-sm text-gray-600">{deptData.teachers} teachers</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">{deptData.avgAttendance}%</p>
                        <div className="flex items-center gap-1">
                          {deptData.trend === "up" ? (
                            <FiTrendingUp className="h-4 w-4 text-green-600" />
                          ) : (
                            <FiTrendingDown className="h-4 w-4 text-red-600" />
                          )}
                          <span className={`text-sm ${deptData.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                            {deptData.trend === "up" ? "Improving" : "Declining"}
                          </span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        deptData.avgAttendance >= 95
                          ? "bg-green-100 text-green-800"
                          : deptData.avgAttendance >= 90
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}>
                        {deptData.avgAttendance >= 95
                          ? "Excellent"
                          : deptData.avgAttendance >= 90
                            ? "Good"
                            : "Needs Improvement"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900">Quick Actions</h3>
          <p className="text-gray-600">Generate specific reports and analytics</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="h-20 flex flex-col items-center justify-center gap-2 border rounded-lg">
            <FiFileText className="h-5 w-5" />
            <span className="text-sm">Monthly Summary</span>
          </button>
          <button className="h-20 flex flex-col items-center justify-center gap-2 border rounded-lg">
            <FiBarChart2 className="h-5 w-5" />
            <span className="text-sm">Trend Analysis</span>
          </button>
          <button className="h-20 flex flex-col items-center justify-center gap-2 border rounded-lg">
            <FiPieChart className="h-5 w-5" />
            <span className="text-sm">Class Comparison</span>
          </button>
          <button className="h-20 flex flex-col items-center justify-center gap-2 border rounded-lg">
            <FiDownload className="h-5 w-5" />
            <span className="text-sm">Custom Report</span>
          </button>
        </div>
      </div>
      </div>
      </DashboardLayout>
  );
};

export default AttendanceReports;