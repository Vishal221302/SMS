import { useState } from "react";
import { FaSearch, FaCalendarAlt, FaUsers, FaCheckCircle, FaTimesCircle, FaClock, FaSave, FaDownload } from "react-icons/fa";
import { format } from "date-fns";
import { DashboardLayout } from "./DashboardLayout";

// Mock data for students
const mockStudents = [
  {
    id: 1,
    name: "Alice Johnson",
    rollNo: "2024001",
    class: "10-A",
    section: "A",
    photo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "Bob Smith",
    rollNo: "2024002",
    class: "10-A",
    section: "A",
    photo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Carol Davis",
    rollNo: "2024003",
    class: "10-A",
    section: "A",
    photo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    name: "David Wilson",
    rollNo: "2024004",
    class: "10-A",
    section: "A",
    photo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    name: "Emma Brown",
    rollNo: "2024005",
    class: "10-A",
    section: "A",
    photo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 6,
    name: "Frank Miller",
    rollNo: "2024006",
    class: "10-A",
    section: "A",
    photo: "/placeholder.svg?height=40&width=40",
  },
];

const classes = ["10-A", "10-B", "9-A", "9-B", "8-A", "8-B"];
const subjects = ["Mathematics", "English", "Science", "History", "Geography"];

export default function StudentAttendance() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [attendance, setAttendance] = useState([]);
  const [bulkAction, setBulkAction] = useState("");
  const [showCalendar, setShowCalendar] = useState(false);

  const filteredStudents = mockStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNo.includes(searchTerm) ||
      student.class.includes(searchTerm)
  );

  const getAttendanceStatus = (studentId) => {
    const record = attendance.find((a) => a.studentId === studentId);
    return record?.status || "present";
  };

  const updateAttendance = (studentId, status, remarks) => {
    setAttendance((prev) => {
      const existing = prev.find((a) => a.studentId === studentId);
      if (existing) {
        return prev.map((a) => (a.studentId === studentId ? { ...a, status, remarks } : a));
      } else {
        return [...prev, { studentId, status, remarks }];
      }
    });
  };

  const applyBulkAction = () => {
    if (!bulkAction) return;

    filteredStudents.forEach((student) => {
      updateAttendance(student.id, bulkAction);
    });
    setBulkAction("");
  };

  const saveAttendance = () => {
    console.log("Saving attendance:", {
      date: selectedDate,
      class: selectedClass,
      subject: selectedSubject,
      attendance,
    });
    alert("Attendance saved successfully!");
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "present":
        return <FaCheckCircle className="text-green-600" />;
      case "absent":
        return <FaTimesCircle className="text-red-600" />;
      case "late":
        return <FaClock className="text-yellow-600" />;
      case "excused":
        return <FaCheckCircle className="text-blue-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "present":
        return "bg-green-100 text-green-800 border-green-200";
      case "absent":
        return "bg-red-100 text-red-800 border-red-200";
      case "late":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "excused":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "";
    }
  };

  const getButtonClass = (status, currentStatus) => {
    const baseClass = "px-3 py-1 rounded-md text-sm font-medium flex items-center gap-1";
    if (status === currentStatus) {
      return `${baseClass} ${getStatusColor(status)}`;
    }
    return `${baseClass} bg-gray-100 text-gray-800 border border-gray-200`;
  };

  const attendanceStats = {
    present: attendance.filter((a) => a.status === "present").length,
    absent: attendance.filter((a) => a.status === "absent").length,
    late: attendance.filter((a) => a.status === "late").length,
    excused: attendance.filter((a) => a.status === "excused").length,
    total: filteredStudents.length,
  };

    return (
      <DashboardLayout>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Attendance</h1>
          <p className="text-gray-600">Mark daily attendance for students</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium">
            <FaDownload />
            Export
          </button>
          <button 
            onClick={saveAttendance} 
            disabled={attendance.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium disabled:opacity-50"
          >
            <FaSave />
            Save Attendance
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Attendance Filters</h2>
          <p className="text-gray-600">Select date, class, and subject to mark attendance</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Date Picker */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <div className="relative">
              <button
                onClick={() => setShowCalendar(!showCalendar)}
                className="w-full flex items-center justify-between px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-left"
              >
                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-gray-400" />
                  {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                </div>
              </button>
              {showCalendar && (
                <div className="absolute z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                  <div className="p-2">
                    <div className="flex justify-between items-center mb-2">
                      <button 
                        onClick={() => {
                          const newDate = new Date(selectedDate);
                          newDate.setMonth(newDate.getMonth() - 1);
                          setSelectedDate(newDate);
                        }}
                        className="p-1"
                      >
                        &lt;
                      </button>
                      <span>{format(selectedDate, "MMMM yyyy")}</span>
                      <button 
                        onClick={() => {
                          const newDate = new Date(selectedDate);
                          newDate.setMonth(newDate.getMonth() + 1);
                          setSelectedDate(newDate);
                        }}
                        className="p-1"
                      >
                        &gt;
                      </button>
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                        <div key={day} className="text-center text-sm font-medium">
                          {day}
                        </div>
                      ))}
                      {/* Simplified calendar days - in a real app you'd generate these dynamically */}
                      {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                        <button
                          key={day}
                          onClick={() => {
                            const newDate = new Date(selectedDate);
                            newDate.setDate(day);
                            setSelectedDate(newDate);
                            setShowCalendar(false);
                          }}
                          className={`p-1 rounded-full ${selectedDate.getDate() === day ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Class Selection */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Class</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select class</option>
              {classes.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>

          {/* Subject Selection */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select subject</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>

          {/* Search */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Search Students</label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or roll no..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { icon: <FaUsers className="text-gray-600" />, label: "Total", value: attendanceStats.total, color: "" },
          { icon: <FaCheckCircle className="text-green-600" />, label: "Present", value: attendanceStats.present, color: "text-green-600" },
          { icon: <FaTimesCircle className="text-red-600" />, label: "Absent", value: attendanceStats.absent, color: "text-red-600" },
          { icon: <FaClock className="text-yellow-600" />, label: "Late", value: attendanceStats.late, color: "text-yellow-600" },
          { icon: <FaCheckCircle className="text-blue-600" />, label: "Excused", value: attendanceStats.excused, color: "text-blue-600" },
        ].map((stat, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center gap-2">
              {stat.icon}
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bulk Actions */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-700">Bulk Action:</label>
          <select
            value={bulkAction}
            onChange={(e) => setBulkAction(e.target.value)}
            className="w-48 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select action</option>
            <option value="present">Mark All Present</option>
            <option value="absent">Mark All Absent</option>
            <option value="late">Mark All Late</option>
            <option value="excused">Mark All Excused</option>
          </select>
          <button
            onClick={applyBulkAction}
            disabled={!bulkAction}
            className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium disabled:opacity-50"
          >
            Apply to All
          </button>
        </div>
      </div>

      {/* Student List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Student List</h2>
          <p className="text-gray-600">Mark attendance for each student</p>
        </div>
        <div className="p-6 space-y-4">
          {filteredStudents.map((student) => {
            const currentStatus = getAttendanceStatus(student.id);
            const currentRecord = attendance.find((a) => a.studentId === student.id);

            return (
              <div key={student.id} className="flex items-center gap-4 p-4 border rounded-lg">
                <img
                  src={student.photo || "/placeholder.svg"}
                  alt={student.name}
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{student.name}</h3>
                  <p className="text-sm text-gray-600">
                    Roll No: {student.rollNo} | Class: {student.class}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {["present", "absent", "late", "excused"].map((status) => (
                    <button
                      key={status}
                      onClick={() => updateAttendance(student.id, status)}
                      className={getButtonClass(status, currentStatus)}
                    >
                      {getStatusIcon(status)}
                      <span className="capitalize">{status}</span>
                    </button>
                  ))}
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(currentStatus)}`}>
                  {currentStatus}
                </span>
              </div>
            );
          })}
        </div>
      </div>
            </div>
            </DashboardLayout>
  );
}