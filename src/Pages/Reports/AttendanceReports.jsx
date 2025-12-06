"use client";

import { useState } from "react";
import {
  Download,
  Filter,
  Search,
  Users,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  UserCheck,
  DollarSign,
} from "lucide-react";
import { DashboardLayout } from "../DashboardLayout";

const AttendanceReportsAll = () => {
  // Mock data for attendance reports
  const studentAttendanceData = [
    {
      studentId: "STU001",
      studentName: "Alice Johnson",
      class: "10-A",
      totalDays: 180,
      presentDays: 172,
      absentDays: 8,
      lateCount: 3,
      attendancePercentage: 95.6,
      status: "Excellent",
      lastAbsent: "2024-01-15",
    },
    {
      studentId: "STU002",
      studentName: "Bob Smith",
      class: "10-A",
      totalDays: 180,
      presentDays: 158,
      absentDays: 22,
      lateCount: 8,
      attendancePercentage: 87.8,
      status: "Good",
      lastAbsent: "2024-01-20",
    },
    {
      studentId: "STU003",
      studentName: "Carol Davis",
      class: "9-B",
      totalDays: 180,
      presentDays: 135,
      absentDays: 45,
      lateCount: 12,
      attendancePercentage: 75.0,
      status: "Poor",
      lastAbsent: "2024-01-22",
    },
  ];

  const teacherAttendanceData = [
    {
      teacherId: "TCH001",
      teacherName: "Dr. Sarah Wilson",
      department: "Mathematics",
      totalDays: 200,
      presentDays: 195,
      absentDays: 5,
      leavesTaken: 3,
      attendancePercentage: 97.5,
      status: "Excellent",
    },
    {
      teacherId: "TCH002",
      teacherName: "Mr. John Davis",
      department: "English",
      totalDays: 200,
      presentDays: 188,
      absentDays: 12,
      leavesTaken: 8,
      attendancePercentage: 94.0,
      status: "Good",
    },
  ];

  const classAttendanceData = [
    { class: "9-A", totalStudents: 45, avgAttendance: 89.2, presentToday: 42, absentToday: 3 },
    { class: "9-B", totalStudents: 42, avgAttendance: 85.7, presentToday: 38, absentToday: 4 },
    { class: "10-A", totalStudents: 48, avgAttendance: 91.5, presentToday: 46, absentToday: 2 },
    { class: "10-B", totalStudents: 44, avgAttendance: 88.3, presentToday: 41, absentToday: 3 },
  ];

  const monthlyTrends = [
    { month: "Sep 2023", studentAttendance: 92.5, teacherAttendance: 96.8 },
    { month: "Oct 2023", studentAttendance: 89.3, teacherAttendance: 95.2 },
    { month: "Nov 2023", studentAttendance: 87.8, teacherAttendance: 94.5 },
    { month: "Dec 2023", studentAttendance: 85.2, teacherAttendance: 93.8 },
    { month: "Jan 2024", studentAttendance: 88.7, teacherAttendance: 95.5 },
    { month: "Feb 2024", studentAttendance: 90.1, teacherAttendance: 96.2 },
  ];

  const reportStats = {
    totalStudents: 1250,
    presentToday: 1180,
    absentToday: 70,
    avgStudentAttendance: 88.5,
    totalTeachers: 85,
    teachersPresentToday: 82,
    teachersAbsentToday: 3,
    avgTeacherAttendance: 95.2,
    lowAttendanceStudents: 125,
    perfectAttendanceStudents: 89,
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState("current");
  const [attendanceThreshold, setAttendanceThreshold] = useState("75");
  const [reportType, setReportType] = useState("overview");

  const filteredStudentData = studentAttendanceData.filter((student) => {
    const matchesSearch =
      student.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === "all" || student.class === selectedClass;
    const matchesThreshold =
      attendanceThreshold === "all" || student.attendancePercentage >= Number.parseInt(attendanceThreshold);

    return matchesSearch && matchesClass && matchesThreshold;
  });

  const handleExportReport = (format) => {
    console.log(`Exporting attendance report as ${format}`);
    // Implementation for export functionality
  };

  const getAttendanceStatus = (percentage) => {
    if (percentage >= 95) return { status: "Excellent", variant: "default" };
    if (percentage >= 85) return { status: "Good", variant: "secondary" };
    if (percentage >= 75) return { status: "Average", variant: "outline" };
    return { status: "Poor", variant: "destructive" };
  };

  // Custom UI components
  const Button = ({ children, onClick, variant = "default", size = "default", className = "", ...props }) => {
    const baseClasses = "inline-flex items-center justify-between rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const variantClasses = {
      default: "bg-blue-600 text-white hover:bg-blue-700",
      outline: "border border-gray-300 bg-white hover:bg-gray-50",
      secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
      destructive: "bg-red-600 text-white hover:bg-red-700",
    };
    const sizeClasses = {
      default: "h-10 px-4 py-2",
      sm: "h-9 px-3 rounded-md text-sm",
      lg: "h-11 px-8 rounded-md",
    };

    return (
      <button
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  };

  const Card = ({ children, className = "", ...props }) => {
    return (
      <div
        className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  };

  const CardHeader = ({ children, className = "" }) => {
    return <div className={`border-b p-6 ${className}`}>{children}</div>;
  };

  const CardTitle = ({ children, className = "" }) => {
    return <h3 className={`text-lg font-semibold ${className}`}>{children}</h3>;
  };

  const CardDescription = ({ children, className = "" }) => {
    return <p className={`text-sm text-gray-500 ${className}`}>{children}</p>;
  };

  const CardContent = ({ children, className = "" }) => {
    return <div className={`p-6 ${className}`}>{children}</div>;
  };

  const Input = ({ className = "", ...props }) => {
    return (
      <input
        className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
    );
  };

  const Label = ({ children, className = "", ...props }) => {
    return (
      <label
        className={`block text-sm font-medium text-gray-700 mb-1 ${className}`}
        {...props}
      >
        {children}
      </label>
    );
  };

  const Select = ({ children, value, onValueChange, className = "" }) => {
    return (
      <select
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      >
        {children}
      </select>
    );
  };

  const Badge = ({ children, variant = "default", className = "", ...props }) => {
    const variantClasses = {
      default: "bg-blue-100 text-blue-800",
      secondary: "bg-gray-100 text-gray-800",
      outline: "border border-gray-300 bg-white text-gray-700",
      destructive: "bg-red-100 text-red-800",
    };

    return (
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variantClasses[variant]} ${className}`}
        {...props}
      >
        {children}
      </span>
    );
  };

  const Progress = ({ value, className = "", ...props }) => {
    return (
      <div className={`w-full bg-gray-200 rounded-full h-2 ${className}`} {...props}>
        <div
          className="bg-blue-600 h-2 rounded-full"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    );
  };

  const Tabs = ({ children, value, onValueChange, className = "" }) => {
    return (
      <div className={className}>
        {children}
      </div>
    );
  };

  const TabsList = ({ children, className = "" }) => {
    return (
      <div className={`inline-flex items-center justify-between rounded-md bg-gray-100 p-1 ${className}`}>
        {children}
      </div>
    );
  };

  const TabsTrigger = ({ children, value, className = "", ...props }) => {
    return (
      <button
        className={`inline-flex items-center justify-between whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
          value === reportType ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
        } ${className}`}
        onClick={() => setReportType(value)}
        {...props}
      >
        {children}
      </button>
    );
  };

  const TabsContent = ({ children, value, className = "" }) => {
    return (
      <div className={`mt-4 ${value === reportType ? "block" : "hidden"} ${className}`}>
        {children}
      </div>
    );
  };

  const Table = ({ children, className = "" }) => {
    return (
      <div className={`w-full overflow-auto ${className}`}>
        <table className="w-full caption-bottom text-sm">{children}</table>
      </div>
    );
  };

  const TableHeader = ({ children, className = "" }) => {
    return <thead className={className}>{children}</thead>;
  };

  const TableBody = ({ children, className = "" }) => {
    return <tbody className={className}>{children}</tbody>;
  };

  const TableRow = ({ children, className = "" }) => {
    return <tr className={`border-b ${className}`}>{children}</tr>;
  };

  const TableHead = ({ children, className = "" }) => {
    return (
      <th
        className={`h-12 px-4 text-left align-middle font-medium text-gray-500 [&:has([role=checkbox])]:pr-0 ${className}`}
      >
        {children}
      </th>
    );
  };

  const TableCell = ({ children, className = "" }) => {
    return (
      <td className={`p-4 align-middle [&:has([role=checkbox])]:pr-0 ${className}`}>
        {children}
      </td>
    );
  };

  return (<DashboardLayout>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Attendance Reports</h1>
          <p className="text-gray-600">Comprehensive attendance analytics and tracking</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => handleExportReport("pdf")} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button onClick={() => handleExportReport("excel")} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Students Present Today</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.presentToday}</p>
                <p className="text-xs text-blue-600">
                  {((reportStats.presentToday / reportStats.totalStudents) * 100).toFixed(1)}% attendance
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg Student Attendance</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.avgStudentAttendance}%</p>
                <p className="text-xs text-green-600">This month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <UserCheck className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Teachers Present</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.teachersPresentToday}</p>
                <p className="text-xs text-purple-600">{reportStats.avgTeacherAttendance}% avg</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Low Attendance</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.lowAttendanceStudents}</p>
                <p className="text-xs text-red-600">Below 75%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Class-wise Attendance Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Class-wise Attendance Overview
          </CardTitle>
          <CardDescription>Today's attendance and monthly averages by class</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {classAttendanceData.map((classData) => (
              <Card key={classData.class}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold">{classData.class}</h3>
                      <Badge variant="outline">{classData.totalStudents} students</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Today's Attendance</span>
                        <span className="font-medium">
                          {classData.presentToday}/{classData.totalStudents}
                        </span>
                      </div>
                      <Progress value={(classData.presentToday / classData.totalStudents) * 100} className="h-2" />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Monthly Avg</span>
                      <Badge
                        variant={
                          classData.avgAttendance >= 90
                            ? "default"
                            : classData.avgAttendance >= 80
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {classData.avgAttendance}%
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Attendance Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Attendance Trends
          </CardTitle>
          <CardDescription>Monthly attendance trends for students and teachers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {monthlyTrends.map((trend) => (
              <div key={trend.month} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{trend.month}</span>
                  <div className="flex gap-4 text-sm">
                    <span className="text-blue-600">Students: {trend.studentAttendance}%</span>
                    <span className="text-green-600">Teachers: {trend.teacherAttendance}%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Progress value={trend.studentAttendance} className="h-2" />
                  <Progress value={trend.teacherAttendance} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Report Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="search"
                  placeholder="Search by name or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="class">Class</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <option value="all">All Classes</option>
                <option value="9-A">Class 9-A</option>
                <option value="9-B">Class 9-B</option>
                <option value="10-A">Class 10-A</option>
                <option value="10-B">Class 10-B</option>
              </Select>
            </div>

            <div>
              <Label htmlFor="month">Time Period</Label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <option value="current">Current Month</option>
                <option value="last">Last Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </Select>
            </div>

            <div>
              <Label htmlFor="threshold">Attendance Threshold</Label>
              <Select value={attendanceThreshold} onValueChange={setAttendanceThreshold}>
                <option value="all">All Students</option>
                <option value="95">Above 95%</option>
                <option value="85">Above 85%</option>
                <option value="75">Above 75%</option>
                <option value="0">Below 75%</option>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Content */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Attendance Reports</CardTitle>
          <CardDescription>
            Showing {filteredStudentData.length} of {studentAttendanceData.length} records
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={reportType} onValueChange={setReportType}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="students">Students</TabsTrigger>
              <TabsTrigger value="teachers">Teachers</TabsTrigger>
              <TabsTrigger value="defaulters">Low Attendance</TabsTrigger>
              <TabsTrigger value="feeAnalysis">Fee Collection</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Attendance Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Excellent (95%+)</span>
                        <Badge variant="default">{reportStats.perfectAttendanceStudents} students</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Good (85-94%)</span>
                        <Badge variant="secondary">450 students</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Average (75-84%)</span>
                        <Badge variant="outline">586 students</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Poor (&lt;75%)</span>
                        <Badge variant="destructive">{reportStats.lowAttendanceStudents} students</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Today's Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span>Present</span>
                        </div>
                        <span className="font-bold text-green-600">{reportStats.presentToday}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                          <span>Absent</span>
                        </div>
                        <span className="font-bold text-red-600">{reportStats.absentToday}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Clock className="w-5 h-5 text-yellow-600" />
                          <span>Late Arrivals</span>
                        </div>
                        <span className="font-bold text-yellow-600">15</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Teacher Attendance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Present Today</span>
                        <Badge variant="default">{reportStats.teachersPresentToday}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>On Leave</span>
                        <Badge variant="secondary">{reportStats.teachersAbsentToday}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Average Attendance</span>
                        <Badge variant="outline">{reportStats.avgTeacherAttendance}%</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="students" className="mt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Total Days</TableHead>
                      <TableHead>Present</TableHead>
                      <TableHead>Absent</TableHead>
                      <TableHead>Late</TableHead>
                      <TableHead>Attendance %</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Absent</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudentData.map((student) => {
                      const statusInfo = getAttendanceStatus(student.attendancePercentage);
                      return (
                        <TableRow key={student.studentId}>
                          <TableCell className="font-medium">{student.studentId}</TableCell>
                          <TableCell>{student.studentName}</TableCell>
                          <TableCell>{student.class}</TableCell>
                          <TableCell>{student.totalDays}</TableCell>
                          <TableCell>{student.presentDays}</TableCell>
                          <TableCell>{student.absentDays}</TableCell>
                          <TableCell>{student.lateCount}</TableCell>
                          <TableCell className="font-medium">{student.attendancePercentage}%</TableCell>
                          <TableCell>
                            <Badge variant={statusInfo.variant}>{statusInfo.status}</Badge>
                          </TableCell>
                          <TableCell>{student.lastAbsent}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="teachers" className="mt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Teacher ID</TableHead>
                      <TableHead>Teacher Name</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Total Days</TableHead>
                      <TableHead>Present</TableHead>
                      <TableHead>Absent</TableHead>
                      <TableHead>Leaves Taken</TableHead>
                      <TableHead>Attendance %</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teacherAttendanceData.map((teacher) => {
                      const statusInfo = getAttendanceStatus(teacher.attendancePercentage);
                      return (
                        <TableRow key={teacher.teacherId}>
                          <TableCell className="font-medium">{teacher.teacherId}</TableCell>
                          <TableCell>{teacher.teacherName}</TableCell>
                          <TableCell>{teacher.department}</TableCell>
                          <TableCell>{teacher.totalDays}</TableCell>
                          <TableCell>{teacher.presentDays}</TableCell>
                          <TableCell>{teacher.absentDays}</TableCell>
                          <TableCell>{teacher.leavesTaken}</TableCell>
                          <TableCell className="font-medium">{teacher.attendancePercentage}%</TableCell>
                          <TableCell>
                            <Badge variant={statusInfo.variant}>{statusInfo.status}</Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="defaulters" className="mt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Attendance %</TableHead>
                      <TableHead>Days Absent</TableHead>
                      <TableHead>Last Present</TableHead>
                      <TableHead>Parent Contact</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudentData
                      .filter((student) => student.attendancePercentage < 75)
                      .map((student) => (
                        <TableRow key={student.studentId}>
                          <TableCell className="font-medium">{student.studentId}</TableCell>
                          <TableCell>{student.studentName}</TableCell>
                          <TableCell>{student.class}</TableCell>
                          <TableCell>
                            <Badge variant="destructive">{student.attendancePercentage}%</Badge>
                          </TableCell>
                          <TableCell className="text-red-600 font-medium">{student.absentDays}</TableCell>
                          <TableCell>{student.lastAbsent}</TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              Contact Parent
                            </Button>
                          </TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              Send Warning
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="feeAnalysis" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Fee Collection Analysis
                  </CardTitle>
                  <CardDescription>Monthly fee collection trends and outstanding payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-lg">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Total Collected</p>
                              <p className="text-2xl font-bold text-gray-900">$45,780</p>
                              <p className="text-xs text-green-600">This month</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Clock className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Pending Payments</p>
                              <p className="text-2xl font-bold text-gray-900">$12,450</p>
                              <p className="text-xs text-blue-600">Due this month</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-red-100 rounded-lg">
                              <AlertTriangle className="w-5 h-5 text-red-600" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Overdue Payments</p>
                              <p className="text-2xl font-bold text-gray-900">$8,230</p>
                              <p className="text-xs text-red-600">Past due date</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                    
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Month</TableHead>
                            <TableHead>Total Due</TableHead>
                            <TableHead>Collected</TableHead>
                            <TableHead>Pending</TableHead>
                            <TableHead>Collection %</TableHead>
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {[
                            { month: "Jan 2024", total: 15000, collected: 14200, pending: 800 },
                            { month: "Dec 2023", total: 15000, collected: 13800, pending: 1200 },
                            { month: "Nov 2023", total: 15000, collected: 14500, pending: 500 },
                            { month: "Oct 2023", total: 15000, collected: 13200, pending: 1800 },
                          ].map((item) => {
                            const percentage = Math.round((item.collected / item.total) * 100);
                            const status = percentage >= 95 ? "Excellent" : percentage >= 85 ? "Good" : "Needs Attention";
                            const variant = percentage >= 95 ? "default" : percentage >= 85 ? "secondary" : "destructive";
                            
                            return (
                              <TableRow key={item.month}>
                                <TableCell>{item.month}</TableCell>
                                <TableCell>${item.total.toLocaleString()}</TableCell>
                                <TableCell>${item.collected.toLocaleString()}</TableCell>
                                <TableCell>${item.pending.toLocaleString()}</TableCell>
                                <TableCell>{percentage}%</TableCell>
                                <TableCell>
                                  <Badge variant={variant}>{status}</Badge>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
    </DashboardLayout>
  );
};

export default AttendanceReportsAll;