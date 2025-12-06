import React, { useState } from 'react';
import { 
FiSearch, 
  FiPlus, 
  FiMoreHorizontal, 
  FiEye, 
  FiEdit2, 
  FiTrash2, 
  FiFilter, 
  FiUsers, 
  FiCalendar, 
  FiTrendingUp 
} from 'react-icons/fi';
import { DashboardLayout } from './DashboardLayout';
import { AddStudentForm } from '../components/Students/Addsudents';
import StudentDocuments from '../components/Students/StudentsDocuments';

// Mock student data
const mockStudents = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@email.com",
    studentId: "STU001",
    grade: "10th Grade",
    class: "10-A",
    phone: "+1 234-567-8901",
    status: "Active",
    enrollmentDate: "2024-01-15",
  },
  {
    id: 2,
    name: "Emma Johnson",
    email: "emma.johnson@email.com",
    studentId: "STU002",
    grade: "9th Grade",
    class: "9-B",
    phone: "+1 234-567-8902",
    status: "Active",
    enrollmentDate: "2024-01-20",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael.brown@email.com",
    studentId: "STU003",
    grade: "11th Grade",
    class: "11-A",
    phone: "+1 234-567-8903",
    status: "Inactive",
    enrollmentDate: "2023-09-10",
  },
  {
    id: 4,
    name: "Sarah Davis",
    email: "sarah.davis@email.com",
    studentId: "STU004",
    grade: "10th Grade",
    class: "10-B",
    phone: "+1 234-567-8904",
    status: "Active",
    enrollmentDate: "2024-02-01",
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david.wilson@email.com",
    studentId: "STU005",
    grade: "12th Grade",
    class: "12-A",
    phone: "+1 234-567-8905",
    status: "Active",
    enrollmentDate: "2023-08-15",
  },
];

export default function StudentList() {
  const [students, setStudents] = useState(mockStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showDocuments, setShowDocuments] = useState(false);
  const [showAssignClass, setShowAssignClass] = useState(false);
  const [showAttendance, setShowAttendance] = useState(false);
  const [showPromote, setShowPromote] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(null);

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.grade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handler functions remain the same as in your original code
  const handleView = (studentId) => console.log("View student:", studentId);
  const handleEdit = (studentId) => console.log("Edit student:", studentId);
  const handleDelete = (studentId) => {
    if (confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((student) => student.id !== studentId));
    }
  };
  const handleAddStudent = () => setShowAddForm(true);
  const handleViewDocuments = (studentId) => {
    const student = students.find((s) => s.id === studentId);
    if (student) {
      setSelectedStudent(student);
      setShowDocuments(true);
    }
  };
  const handleAssignClass = (studentId) => {
    const student = students.find((s) => s.id === studentId);
    if (student) {
      setSelectedStudent(student);
      setShowAssignClass(true);
    }
  };
  const handleViewAttendance = (studentId) => {
    const student = students.find((s) => s.id === studentId);
    if (student) {
      setSelectedStudent(student);
      setShowAttendance(true);
    }
  };
  const handlePromoteStudent = (studentId) => {
    const student = students.find((s) => s.id === studentId);
    if (student) {
      setSelectedStudent(student);
      setShowPromote(true);
    }
  };
  const handleFormSubmit = (studentData) => {
    // Generate new student ID
    const newId = Math.max(...students.map((s) => s.id)) + 1;
    const studentId = `STU${String(newId).padStart(3, "0")}`;

    const newStudent = {
      id: newId,
      name: studentData.fullName,
      email: studentData.email || `${studentData.fullName.toLowerCase().replace(/\s+/g, ".")}@school.edu`,
      studentId: studentId,
      grade: `${studentData.admissionClass}${studentData.admissionClass.includes("Class") ? "" : studentData.admissionClass === "nursery" || studentData.admissionClass === "lkg" || studentData.admissionClass === "ukg" ? "" : "th Grade"}`,
      class: `${studentData.admissionClass}-A`,
      phone: studentData.parentPhone,
      status: "Active",
      enrollmentDate: new Date().toISOString().split("T")[0],
      documents: {
        birthCertificate: studentData.documents?.birthCertificate?.name || null,
        photographs: studentData.documents?.photographs?.name || null,
        addressProof: studentData.documents?.addressProof?.name || null,
        reportCard: studentData.documents?.reportCard?.name || null,
      },
    };

    setStudents([...students, newStudent]);
    setShowAddForm(false);
  };
  const handleDocumentUpdate = (studentId, documents) => {
    setStudents(students.map((student) => (student.id === studentId ? { ...student, documents } : student)));
  };
  const handleClassAssignment = (classData) => {
    if (selectedStudent) {
      setStudents(
        students.map((student) =>
          student.id === selectedStudent.id ? { ...student, class: classData.class, grade: classData.grade } : student
        )
      );
      setShowAssignClass(false);
      setSelectedStudent(null);
    }
  };
  const handleStudentPromotion = (promotionData) => {
    if (selectedStudent) {
      setStudents(
        students.map((student) =>
          student.id === selectedStudent.id
            ? { ...student, grade: promotionData.newGrade, class: promotionData.newClass }
            : student
        )
      );
      setShowPromote(false);
      setSelectedStudent(null);
    }
  };

  return (
    <DashboardLayout>
     <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Student List</h1>
          <p className="text-gray-600 mt-1">Manage all students in your school</p>
        </div>
        <button
          onClick={handleAddStudent}
          className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
        >
          <FiPlus className="h-4 w-4 mr-2" />
          Add Student
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-blue-600">{students.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Students</p>
              <p className="text-2xl font-bold text-green-600">
                {students.filter((s) => s.status === "Active").length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Inactive Students</p>
              <p className="text-2xl font-bold text-red-600">
                {students.filter((s) => s.status === "Inactive").length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">New This Month</p>
              <p className="text-2xl font-bold text-purple-600">2</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-lg font-semibold">Students ({filteredStudents.length})</h2>
            <div className="flex items-center gap-2">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64 border rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="flex items-center px-3 py-2 border rounded-md text-sm">
                <FiFilter className="h-4 w-4 mr-2" />
                Filter
              </button>
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Grade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Class
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Documents
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td className="px-6 py-4 whitespace-nowrap font-medium">{student.studentId}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium">{student.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{student.grade}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{student.class}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.phone}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StudentDocuments student={student} onDocumentUpdate={handleDocumentUpdate} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          student.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="relative">
                        <button 
                          className="p-1 rounded-md hover:bg-gray-100"
                          onClick={() => setIsDropdownOpen(isDropdownOpen === student.id ? null : student.id)}
                        >
                          <FiMoreHorizontal className="h-5 w-5 text-gray-500" />
                        </button>
                        {isDropdownOpen === student.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                            <div className="py-1">
                              <button
                                onClick={() => {
                                  handleView(student.id);
                                  setIsDropdownOpen(null);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                <FiEye className="mr-2 h-4 w-4" />
                                View Details
                              </button>
                              <button
                                onClick={() => {
                                  handleEdit(student.id);
                                  setIsDropdownOpen(null);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                <FiEdit2 className="mr-2 h-4 w-4" />
                                Edit Student
                              </button>
                              <button
                                onClick={() => {
                                  handleAssignClass(student.id);
                                  setIsDropdownOpen(null);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                <FiUsers className="mr-2 h-4 w-4" />
                                Assign Classes
                              </button>
                              <button
                                onClick={() => {
                                  handleViewAttendance(student.id);
                                  setIsDropdownOpen(null);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                <FiCalendar className="mr-2 h-4 w-4" />
                                View Attendance
                              </button>
                              <button
                                onClick={() => {
                                  handlePromoteStudent(student.id);
                                  setIsDropdownOpen(null);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                <FiTrendingUp className="mr-2 h-4 w-4" />
                                Promote Student
                              </button>
                              <button
                                onClick={() => {
                                  handleDelete(student.id);
                                  setIsDropdownOpen(null);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left"
                              >
                                <FiTrash2 className="mr-2 h-4 w-4" />
                                Delete Student
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-auto">
            <div className="p-4 border-b">
              <h2 className="text-xl font-bold text-blue-600">Add New Student</h2>
            </div>
            <div className="p-4">
              <AddStudentForm onSubmit={handleFormSubmit} onCancel={() => setShowAddForm(false)} />
              {/* <form onSubmit={(e) => {
                e.preventDefault();
                
              }}>
                Form fields would go here
                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 border rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Save Student
                  </button>
                </div>
              </form> */}
            </div>
          </div>
        </div>
      )}

      {/* Assign Class Modal */}
      {showAssignClass && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
            <div className="p-4 border-b">
              <h2 className="text-lg font-semibold">Assign Class - {selectedStudent?.name}</h2>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="text-sm font-medium">Select Grade</label>
                <select className="w-full mt-1 p-2 border rounded-md">
                  <option value="">Select Grade</option>
                  <option value="9th Grade">9th Grade</option>
                  <option value="10th Grade">10th Grade</option>
                  <option value="11th Grade">11th Grade</option>
                  <option value="12th Grade">12th Grade</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Select Class</label>
                <select className="w-full mt-1 p-2 border rounded-md">
                  <option value="">Select Class</option>
                  <option value="A">Section A</option>
                  <option value="B">Section B</option>
                  <option value="C">Section C</option>
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => handleClassAssignment({ class: "10-A", grade: "10th Grade" })}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Assign Class
                </button>
                <button
                  onClick={() => setShowAssignClass(false)}
                  className="flex-1 px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Attendance Modal */}
      {showAttendance && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl">
            <div className="p-4 border-b">
              <h2 className="text-lg font-semibold">Attendance Record - {selectedStudent?.name}</h2>
            </div>
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">92%</p>
                  <p className="text-sm text-gray-600">Overall Attendance</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">184</p>
                  <p className="text-sm text-gray-600">Present Days</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <p className="text-2xl font-bold text-red-600">16</p>
                  <p className="text-sm text-gray-600">Absent Days</p>
                </div>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3">Recent Attendance</h4>
                <div className="space-y-2">
                  {[
                    { date: "2024-01-15", status: "Present" },
                    { date: "2024-01-14", status: "Present" },
                    { date: "2024-01-13", status: "Absent" },
                    { date: "2024-01-12", status: "Present" },
                    { date: "2024-01-11", status: "Present" },
                  ].map((record, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                      <span className="text-sm">{record.date}</span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          record.status === "Present" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}
                      >
                        {record.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowAttendance(false)}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Promote Student Modal */}
      {showPromote && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
            <div className="p-4 border-b">
              <h2 className="text-lg font-semibold">Promote Student - {selectedStudent?.name}</h2>
            </div>
            <div className="p-4 space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  Current: {selectedStudent?.grade} - {selectedStudent?.class}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium">Promote to Grade</label>
                <select className="w-full mt-1 p-2 border rounded-md">
                  <option value="">Select New Grade</option>
                  <option value="10th Grade">10th Grade</option>
                  <option value="11th Grade">11th Grade</option>
                  <option value="12th Grade">12th Grade</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Assign to Class</label>
                <select className="w-full mt-1 p-2 border rounded-md">
                  <option value="">Select Class</option>
                  <option value="A">Section A</option>
                  <option value="B">Section B</option>
                  <option value="C">Section C</option>
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => handleStudentPromotion({ newGrade: "11th Grade", newClass: "11-A" })}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Promote Student
                </button>
                <button
                  onClick={() => setShowPromote(false)}
                  className="flex-1 px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </DashboardLayout>
  );
}