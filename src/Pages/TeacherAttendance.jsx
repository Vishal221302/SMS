import { useState } from "react";
import { FiSearch, FiCalendar, FiUsers, FiCheckCircle, FiXCircle, FiClock, FiSave, FiDownload, FiMapPin } from "react-icons/fi";
import { DashboardLayout } from "./DashboardLayout";

// Mock data for teachers
const mockTeachers = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    employeeId: "EMP001",
    department: "Mathematics",
    subjects: ["Algebra", "Calculus"],
    phone: "+1 234-567-8901",
    photo: "/placeholder.svg?height=40&width=40",
    shift: "Morning",
  },
  {
    id: 2,
    name: "Prof. Michael Brown",
    employeeId: "EMP002",
    department: "English",
    subjects: ["Literature", "Grammar"],
    phone: "+1 234-567-8902",
    photo: "/placeholder.svg?height=40&width=40",
    shift: "Morning",
  },
  {
    id: 3,
    name: "Ms. Emily Davis",
    employeeId: "EMP003",
    department: "Science",
    subjects: ["Physics", "Chemistry"],
    phone: "+1 234-567-8903",
    photo: "/placeholder.svg?height=40&width=40",
    shift: "Afternoon",
  },
  {
    id: 4,
    name: "Mr. Robert Wilson",
    employeeId: "EMP004",
    department: "History",
    subjects: ["World History", "Geography"],
    phone: "+1 234-567-8904",
    photo: "/placeholder.svg?height=40&width=40",
    shift: "Morning",
  },
  {
    id: 5,
    name: "Dr. Lisa Anderson",
    employeeId: "EMP005",
    department: "Science",
    subjects: ["Biology", "Environmental Science"],
    phone: "+1 234-567-8905",
    photo: "/placeholder.svg?height=40&width=40",
    shift: "Full Day",
  },
];

const departments = ["Mathematics", "English", "Science", "History", "Physical Education", "Arts"];
const shifts = ["Morning", "Afternoon", "Evening", "Full Day"];

const TeacherAttendance = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments");
  const [selectedShift, setSelectedShift] = useState("All Shifts");
  const [searchTerm, setSearchTerm] = useState("");
  const [attendance, setAttendance] = useState([]);
  const [bulkAction, setBulkAction] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);

  const filteredTeachers = mockTeachers.filter(
    (teacher) =>
      (teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.employeeId.includes(searchTerm) ||
        teacher.department.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedDepartment === "All Departments" || teacher.department === selectedDepartment) &&
      (selectedShift === "All Shifts" || teacher.shift === selectedShift)
  );

  const getAttendanceStatus = (teacherId) => {
    const record = attendance.find((a) => a.teacherId === teacherId);
    return record?.status || "present";
  };

  const getAttendanceRecord = (teacherId) => {
    return attendance.find((a) => a.teacherId === teacherId);
  };

  const updateAttendance = (
    teacherId,
    status,
    checkInTime,
    checkOutTime,
    remarks,
    leaveReason
  ) => {
    setAttendance((prev) => {
      const existing = prev.find((a) => a.teacherId === teacherId);
      if (existing) {
        return prev.map((a) =>
          a.teacherId === teacherId ? { ...a, status, checkInTime, checkOutTime, remarks, leaveReason } : a
        );
      } else {
        return [...prev, { teacherId, status, checkInTime, checkOutTime, remarks, leaveReason }];
      }
    });
  };

  const applyBulkAction = () => {
    if (!bulkAction) return;

    filteredTeachers.forEach((teacher) => {
      updateAttendance(teacher.id, bulkAction);
    });
    setBulkAction("");
  };

  const saveAttendance = () => {
    console.log("Saving teacher attendance:", {
      date: selectedDate,
      department: selectedDepartment,
      shift: selectedShift,
      attendance,
    });
    alert("Teacher attendance saved successfully!");
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "present":
        return <FiCheckCircle className="h-4 w-4 text-green-600" />;
      case "absent":
        return <FiXCircle className="h-4 w-4 text-red-600" />;
      case "late":
        return <FiClock className="h-4 w-4 text-yellow-600" />;
      case "half-day":
        return <FiClock className="h-4 w-4 text-orange-600" />;
      case "on-leave":
        return <FiMapPin className="h-4 w-4 text-blue-600" />;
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
      case "half-day":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "on-leave":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "";
    }
  };

  const attendanceStats = {
    present: attendance.filter((a) => a.status === "present").length,
    absent: attendance.filter((a) => a.status === "absent").length,
    late: attendance.filter((a) => a.status === "late").length,
    halfDay: attendance.filter((a) => a.status === "half-day").length,
    onLeave: attendance.filter((a) => a.status === "on-leave").length,
    total: filteredTeachers.length,
  };

  const openDetailsDialog = (teacherId) => {
    setSelectedTeacher(teacherId);
    setDetailsDialogOpen(true);
  };

  const selectedTeacherData = selectedTeacher ? mockTeachers.find((t) => t.id === selectedTeacher) : null;
  const selectedTeacherRecord = selectedTeacher ? getAttendanceRecord(selectedTeacher) : null;

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

    return (
      <DashboardLayout>
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teacher Attendance</h1>
          <p className="text-gray-600">Mark daily attendance for teaching staff</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center px-3 py-2 border rounded-md text-sm font-medium">
            <FiDownload className="h-4 w-4 mr-2" />
            Export
          </button>
          <button 
            onClick={saveAttendance} 
            disabled={attendance.length === 0}
            className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-md text-sm font-medium disabled:opacity-50"
          >
            <FiSave className="h-4 w-4 mr-2" />
            Save Attendance
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">Attendance Filters</h2>
          <p className="text-gray-600">Select date, department, and shift to mark attendance</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Date Picker */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <div className="relative">
              <button
                className="w-full flex justify-between items-center px-3 py-2 border rounded-md text-left text-sm font-normal"
              >
                <div className="flex items-center">
                  <FiCalendar className="mr-2 h-4 w-4" />
                  {selectedDate ? formatDate(selectedDate) : "Pick a date"}
                </div>
              </button>
              <input
                type="date"
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                value={selectedDate.toISOString().split('T')[0]}
                onChange={(e) => setSelectedDate(new Date(e.target.value))}
              />
            </div>
          </div>

          {/* Department Selection */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-3 py-2 border rounded-md text-sm"
            >
              <option value="All Departments">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          {/* Shift Selection */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Shift</label>
            <select
              value={selectedShift}
              onChange={(e) => setSelectedShift(e.target.value)}
              className="w-full px-3 py-2 border rounded-md text-sm"
            >
              <option value="All Shifts">All Shifts</option>
              {shifts.map((shift) => (
                <option key={shift} value={shift}>
                  {shift}
                </option>
              ))}
            </select>
          </div>

          {/* Search */}
          <div className="space-y-2 md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Search Teachers</label>
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search by name, ID, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border rounded-md text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center gap-2">
            <FiUsers className="h-4 w-4 text-gray-600" />
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold">{attendanceStats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center gap-2">
            <FiCheckCircle className="h-4 w-4 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">Present</p>
              <p className="text-2xl font-bold text-green-600">{attendanceStats.present}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center gap-2">
            <FiXCircle className="h-4 w-4 text-red-600" />
            <div>
              <p className="text-sm text-gray-600">Absent</p>
              <p className="text-2xl font-bold text-red-600">{attendanceStats.absent}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center gap-2">
            <FiClock className="h-4 w-4 text-yellow-600" />
            <div>
              <p className="text-sm text-gray-600">Late</p>
              <p className="text-2xl font-bold text-yellow-600">{attendanceStats.late}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center gap-2">
            <FiClock className="h-4 w-4 text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">Half Day</p>
              <p className="text-2xl font-bold text-orange-600">{attendanceStats.halfDay}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center gap-2">
            <FiMapPin className="h-4 w-4 text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">On Leave</p>
              <p className="text-2xl font-bold text-blue-600">{attendanceStats.onLeave}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex items-center gap-4">
          <label className="block text-sm font-medium text-gray-700">Bulk Action:</label>
          <select
            value={bulkAction}
            onChange={(e) => setBulkAction(e.target.value)}
            className="w-48 px-3 py-2 border rounded-md text-sm"
          >
            <option value="">Select action</option>
            <option value="present">Mark All Present</option>
            <option value="absent">Mark All Absent</option>
            <option value="late">Mark All Late</option>
            <option value="half-day">Mark All Half Day</option>
            <option value="on-leave">Mark All On Leave</option>
          </select>
          <button
            onClick={applyBulkAction}
            disabled={!bulkAction}
            className="px-3 py-2 border rounded-md text-sm font-medium disabled:opacity-50"
          >
            Apply to All
          </button>
        </div>
      </div>

      {/* Teacher List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <h2 className="text-lg font-bold text-gray-900">Teacher List</h2>
          <p className="text-gray-600">Mark attendance for each teacher</p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {filteredTeachers.map((teacher) => {
              const currentStatus = getAttendanceStatus(teacher.id);
              const currentRecord = getAttendanceRecord(teacher.id);

              return (
                <div key={teacher.id} className="flex items-center gap-4 p-4 border rounded-lg">
                  <img
                    src={teacher.photo || "/placeholder.svg"}
                    alt={teacher.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{teacher.name}</h3>
                    <p className="text-sm text-gray-600">
                      ID: {teacher.employeeId} | {teacher.department} | {teacher.shift}
                    </p>
                    <p className="text-xs text-gray-500">Subjects: {teacher.subjects.join(", ")}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {["present", "absent", "late", "half-day", "on-leave"].map((status) => (
                      <button
                        key={status}
                        className={`flex items-center px-3 py-1 rounded-md text-xs capitalize ${
                          currentStatus === status
                            ? `bg-blue-600 text-white ${getStatusColor(status)}`
                            : "border"
                        }`}
                        onClick={() => updateAttendance(teacher.id, status)}
                      >
                        {getStatusIcon(status)}
                        <span className="ml-1 hidden sm:inline">
                          {status === "half-day" ? "Half Day" : status === "on-leave" ? "Leave" : status}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(currentStatus)}`}>
                      {currentStatus === "half-day"
                        ? "Half Day"
                        : currentStatus === "on-leave"
                        ? "On Leave"
                        : currentStatus}
                    </span>
                    <button
                      className="px-3 py-1 border rounded-md text-sm"
                      onClick={() => openDetailsDialog(teacher.id)}
                    >
                      Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Details Dialog */}
      {detailsDialogOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="mb-4">
              <h3 className="text-lg font-bold">Attendance Details</h3>
              <p className="text-gray-600">
                {selectedTeacherData ? `Update attendance details for ${selectedTeacherData.name}` : ""}
              </p>
            </div>
            {selectedTeacherData && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedTeacherData.photo || "/placeholder.svg"}
                    alt={selectedTeacherData.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-medium">{selectedTeacherData.name}</h3>
                    <p className="text-sm text-gray-600">{selectedTeacherData.employeeId}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Check-in Time</label>
                    <input
                      type="time"
                      className="w-full px-3 py-2 border rounded-md"
                      value={selectedTeacherRecord?.checkInTime || ""}
                      onChange={(e) =>
                        updateAttendance(
                          selectedTeacher,
                          selectedTeacherRecord?.status || "present",
                          e.target.value,
                          selectedTeacherRecord?.checkOutTime,
                          selectedTeacherRecord?.remarks,
                          selectedTeacherRecord?.leaveReason
                        )
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Check-out Time</label>
                    <input
                      type="time"
                      className="w-full px-3 py-2 border rounded-md"
                      value={selectedTeacherRecord?.checkOutTime || ""}
                      onChange={(e) =>
                        updateAttendance(
                          selectedTeacher,
                          selectedTeacherRecord?.status || "present",
                          selectedTeacherRecord?.checkInTime,
                          e.target.value,
                          selectedTeacherRecord?.remarks,
                          selectedTeacherRecord?.leaveReason
                        )
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Remarks</label>
                  <textarea
                    className="w-full px-3 py-2 border rounded-md"
                    placeholder="Add any remarks..."
                    value={selectedTeacherRecord?.remarks || ""}
                    onChange={(e) =>
                      updateAttendance(
                        selectedTeacher,
                        selectedTeacherRecord?.status || "present",
                        selectedTeacherRecord?.checkInTime,
                        selectedTeacherRecord?.checkOutTime,
                        e.target.value,
                        selectedTeacherRecord?.leaveReason
                      )
                    }
                  />
                </div>

                {selectedTeacherRecord?.status === "on-leave" && (
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Leave Reason</label>
                    <textarea
                      className="w-full px-3 py-2 border rounded-md"
                      placeholder="Reason for leave..."
                      value={selectedTeacherRecord?.leaveReason || ""}
                      onChange={(e) =>
                        updateAttendance(
                          selectedTeacher,
                          selectedTeacherRecord?.status || "present",
                          selectedTeacherRecord?.checkInTime,
                          selectedTeacherRecord?.checkOutTime,
                          selectedTeacherRecord?.remarks,
                          e.target.value
                        )
                      }
                    />
                  </div>
                )}

                <button
                  onClick={() => setDetailsDialogOpen(false)}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-md"
                >
                  Save Details
                </button>
              </div>
            )}
          </div>
        </div>
      )}
            </div>
            </DashboardLayout>
  );
};

export default TeacherAttendance;