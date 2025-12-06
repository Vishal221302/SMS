import { useState } from "react";
import { 
  FiSearch, 
  FiPlus, 
  FiMoreHorizontal, 
  FiEye, 
  FiEdit2, 
  FiTrash2, 
  FiFilter, 
  FiBookOpen, 
  FiUsers, 
  FiCalendar 
} from "react-icons/fi";
import { DashboardLayout } from "./DashboardLayout";
import AddTeacherForm from "../components/Teaches/AddTeacher";
import SubjectClassAssignment from "../components/Teaches/SubjectClassAssign";

// Mock teacher data
const mockTeachers = [
   {
    id: 1,
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@school.edu",
    teacherId: "TCH001",
    department: "Mathematics",
    subjects: ["Algebra", "Geometry", "Calculus"],
    classes: ["10-A", "11-B", "12-A"],
    phone: "+1 234-567-8901",
    status: "Active",
    experience: "8 years",
    qualification: "PhD in Mathematics",
    joinDate: "2020-08-15",
  },
  {
    id: 2,
    name: "Mr. Michael Brown",
    email: "michael.brown@school.edu",
    teacherId: "TCH002",
    department: "Science",
    subjects: ["Physics", "Chemistry"],
    classes: ["9-A", "10-B"],
    phone: "+1 234-567-8902",
    status: "Active",
    experience: "5 years",
    qualification: "MSc in Physics",
    joinDate: "2021-01-10",
  },
  {
    id: 3,
    name: "Ms. Emily Davis",
    email: "emily.davis@school.edu",
    teacherId: "TCH003",
    department: "English",
    subjects: ["English Literature", "Creative Writing"],
    classes: ["9-B", "10-A", "11-A"],
    phone: "+1 234-567-8903",
    status: "Active",
    experience: "12 years",
    qualification: "MA in English Literature",
    joinDate: "2018-07-20",
  },
  {
    id: 4,
    name: "Mr. Robert Wilson",
    email: "robert.wilson@school.edu",
    teacherId: "TCH004",
    department: "History",
    subjects: ["World History", "Geography"],
    classes: ["8-A", "9-A"],
    phone: "+1 234-567-8904",
    status: "On Leave",
    experience: "15 years",
    qualification: "MA in History",
    joinDate: "2015-03-12",
  },
  {
    id: 5,
    name: "Ms. Lisa Anderson",
    email: "lisa.anderson@school.edu",
    teacherId: "TCH005",
    department: "Computer Science",
    subjects: ["Programming", "Web Development"],
    classes: ["11-A", "12-B"],
    phone: "+1 234-567-8905",
    status: "Active",
    experience: "6 years",
    qualification: "BTech in Computer Science",
    joinDate: "2022-06-01",
  },
  
];

const TeacherList = () => {
  const [teachers, setTeachers] = useState(mockTeachers);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [showAssignSubjects, setShowAssignSubjects] = useState(false);
  const [showViewDetails, setShowViewDetails] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(null);

  const filteredTeachers = teachers.filter(
    (teacher) =>
      teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.teacherId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.subjects.some((subject) => subject.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Handler functions
  const handleView = (teacherId) => {
    const teacher = teachers.find((t) => t.id === teacherId);
    if (teacher) {
      setSelectedTeacher(teacher);
      setShowViewDetails(true);
    }
  };

  const handleEdit = (teacherId) => {
    const teacher = teachers.find((t) => t.id === teacherId);
    if (teacher) {
      setSelectedTeacher(teacher);
      setShowEditForm(true);
    }
  };

  const handleDelete = (teacherId) => {
    if (confirm("Are you sure you want to delete this teacher?")) {
      setTeachers(teachers.filter((teacher) => teacher.id !== teacherId));
    }
  };

  const handleAssignSubjects = (teacherId) => {
    const teacher = teachers.find((t) => t.id === teacherId);
    if (teacher) {
      setSelectedTeacher(teacher);
      setShowAssignSubjects(true);
    }
  };

  const handleAddTeacher = () => {
    setShowAddForm(true);
  };

  const handleFormSubmit = (teacherData) => {
    const newId = Math.max(...teachers.map((t) => t.id)) + 1;
    const teacherId = `TCH${String(newId).padStart(3, "0")}`;

    const newTeacher = {
      id: newId,
      name: teacherData.name,
      email: teacherData.email,
      teacherId: teacherId,
      department: teacherData.department,
      subjects: teacherData.subjects || [],
      classes: teacherData.classes || [],
      phone: teacherData.phone,
      status: "Active",
      experience: teacherData.experience,
      qualification: teacherData.qualification,
      joinDate: new Date().toISOString().split("T")[0],
    };

    setTeachers([...teachers, newTeacher]);
    setShowAddForm(false);
  };

  const handleSubjectAssignment = (teacherId, assignments) => {
    setTeachers(
      teachers.map((teacher) =>
        teacher.id === teacherId
          ? { ...teacher, subjects: assignments.subjects, classes: assignments.classes }
          : teacher
      )
    );
    setShowAssignSubjects(false);
    setSelectedTeacher(null);
  };

    return (
      <DashboardLayout>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Teacher Management</h1>
          <p className="text-gray-600 mt-1">Manage all teachers and their assignments</p>
        </div>
        <button
          onClick={handleAddTeacher}
          className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
        >
          <FiPlus className="h-4 w-4 mr-2" />
          Add Teacher
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Teachers</p>
              <p className="text-2xl font-bold text-blue-600">{teachers.length}</p>
            </div>
            <FiUsers className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Teachers</p>
              <p className="text-2xl font-bold text-green-600">
                {teachers.filter((t) => t.status === "Active").length}
              </p>
            </div>
            <FiUsers className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">On Leave</p>
              <p className="text-2xl font-bold text-orange-600">
                {teachers.filter((t) => t.status === "On Leave").length}
              </p>
            </div>
            <FiCalendar className="h-8 w-8 text-orange-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Departments</p>
              <p className="text-2xl font-bold text-purple-600">
                {new Set(teachers.map((t) => t.department)).size}
              </p>
            </div>
            <FiBookOpen className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-lg font-semibold">Teachers ({filteredTeachers.length})</h2>
            <div className="flex items-center gap-2">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search teachers..."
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
                    Teacher ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Subjects
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Classes
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Experience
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
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id}>
                    <td className="px-6 py-4 whitespace-nowrap font-medium">{teacher.teacherId}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium">{teacher.name}</div>
                        <div className="text-sm text-gray-600">{teacher.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{teacher.department}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-wrap gap-1">
                        {teacher.subjects.slice(0, 2).map((subject, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 rounded-md text-xs border border-gray-300"
                          >
                            {subject}
                          </span>
                        ))}
                        {teacher.subjects.length > 2 && (
                          <span className="px-2 py-1 rounded-md text-xs border border-gray-300">
                            +{teacher.subjects.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-wrap gap-1">
                        {teacher.classes.slice(0, 2).map((cls, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-800"
                          >
                            {cls}
                          </span>
                        ))}
                        {teacher.classes.length > 2 && (
                          <span className="px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-800">
                            +{teacher.classes.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{teacher.experience}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          teacher.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {teacher.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="relative">
                        <button
                          className="p-1 rounded-md hover:bg-gray-100"
                          onClick={() => setIsDropdownOpen(isDropdownOpen === teacher.id ? null : teacher.id)}
                        >
                          <FiMoreHorizontal className="h-5 w-5 text-gray-500" />
                        </button>
                        {isDropdownOpen === teacher.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                            <div className="py-1">
                              <button
                                onClick={() => {
                                  handleView(teacher.id);
                                  setIsDropdownOpen(null);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                <FiEye className="mr-2 h-4 w-4" />
                                View Details
                              </button>
                              <button
                                onClick={() => {
                                  handleEdit(teacher.id);
                                  setIsDropdownOpen(null);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                <FiEdit2 className="mr-2 h-4 w-4" />
                                Edit Teacher
                              </button>
                              <button
                                onClick={() => {
                                  handleAssignSubjects(teacher.id);
                                  setIsDropdownOpen(null);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                <FiBookOpen className="mr-2 h-4 w-4" />
                                Assign Subjects/Classes
                              </button>
                              <button
                                onClick={() => {
                                  handleDelete(teacher.id);
                                  setIsDropdownOpen(null);
                                }}
                                className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left"
                              >
                                <FiTrash2 className="mr-2 h-4 w-4" />
                                Delete Teacher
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

      {/* Add Teacher Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-auto">
            <div className="p-4 border-b">
              <h2 className="text-xl font-bold text-blue-600">Add New Teacher</h2>
            </div>
            <div className="p-4">
              <AddTeacherForm onSubmit={handleFormSubmit} onCancel={() => setShowAddForm(false)}/>
              <form onSubmit={(e) => {
                e.preventDefault();
                // Handle form submission
              }}>
                {/* Form fields would go here */}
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
                    Save Teacher
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit Teacher Modal */}
      {showEditForm && selectedTeacher && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-auto">
            <div className="p-4 border-b">
              <h2 className="text-xl font-bold text-blue-600">Edit Teacher</h2>
            </div>
            <div className="p-4">
              <AddTeacherForm onSubmit={(data) => {
                  setTeachers(teachers.map((t) => (t.id === selectedTeacher.id ? { ...t, ...data } : t)))
                  setShowEditForm(false)
                  setSelectedTeacher(null)
                }}
                onCancel={() => {
                  setShowEditForm(false)
                  setSelectedTeacher(null)
                }}
                initialData={selectedTeacher}
                isEdit={true}/>
              <form onSubmit={(e) => {
                e.preventDefault();
                // Handle form submission
                setShowEditForm(false);
                setSelectedTeacher(null);
              }}>
                {/* Form fields would go here with initialData={selectedTeacher} */}
                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditForm(false);
                      setSelectedTeacher(null);
                    }}
                    className="px-4 py-2 border rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Update Teacher
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {showViewDetails && selectedTeacher && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl">
            <div className="p-4 border-b">
              <h2 className="text-lg font-semibold">Teacher Details - {selectedTeacher.name}</h2>
            </div>
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Teacher ID</p>
                  <p className="text-sm">{selectedTeacher.teacherId}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Department</p>
                  <p className="text-sm">{selectedTeacher.department}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Email</p>
                  <p className="text-sm">{selectedTeacher.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Phone</p>
                  <p className="text-sm">{selectedTeacher.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Qualification</p>
                  <p className="text-sm">{selectedTeacher.qualification}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Experience</p>
                  <p className="text-sm">{selectedTeacher.experience}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Subjects Teaching</p>
                <div className="flex flex-wrap gap-2">
                  {selectedTeacher.subjects.map((subject, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 rounded-md text-sm border border-gray-300"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Classes Assigned</p>
                <div className="flex flex-wrap gap-2">
                  {selectedTeacher.classes.map((cls, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 rounded-md text-sm bg-gray-100 text-gray-800"
                    >
                      {cls}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowViewDetails(false)}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Assign Subjects/Classes Modal */}
      {showAssignSubjects && selectedTeacher && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-auto">
            
            <div className="p-4">
            <SubjectClassAssignment
                teacher={selectedTeacher}
                onAssignmentUpdate={(teacherId, assignments) => handleSubjectAssignment(teacherId, assignments)}
                onClose={() => {
                  setShowAssignSubjects(false)
                  setSelectedTeacher(null)
                }}
                                />
            </div>
          </div>
        </div>
      )}
            </div>
            </DashboardLayout>
  );
};

export default TeacherList;