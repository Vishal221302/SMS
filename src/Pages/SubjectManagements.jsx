import React, { useState } from "react";
import { 
  FiPlus, 
  FiSearch, 
  FiEdit, 
  FiTrash2, 
  FiBookOpen, 
  FiUsers, 
  FiClock 
} from "react-icons/fi";
import { DashboardLayout } from "./DashboardLayout";

// Mock data for subjects
const mockSubjects = [
  {
    id: 1,
    name: "Mathematics",
    code: "MATH101",
    description: "Advanced mathematics covering algebra, geometry, and calculus",
    grade: "Grade 10",
    teacher: "Dr. Sarah Johnson",
    students: 32,
    duration: "45 mins",
    schedule: "Mon, Wed, Fri - 9:00 AM",
    status: "Active",
  },
  {
    id: 2,
    name: "Physics",
    code: "PHY101",
    description: "Introduction to physics principles and laboratory work",
    grade: "Grade 11",
    teacher: "Prof. Michael Chen",
    students: 28,
    duration: "60 mins",
    schedule: "Tue, Thu - 10:30 AM",
    status: "Active",
  },
  {
    id: 3,
    name: "English Literature",
    code: "ENG201",
    description: "Study of classic and contemporary literature",
    grade: "Grade 12",
    teacher: "Ms. Emily Davis",
    students: 25,
    duration: "45 mins",
    schedule: "Mon, Wed, Fri - 2:00 PM",
    status: "Active",
  },
  {
    id: 4,
    name: "Chemistry",
    code: "CHEM101",
    description: "Basic chemistry concepts and practical experiments",
    grade: "Grade 10",
    teacher: "Dr. Robert Wilson",
    students: 30,
    duration: "60 mins",
    schedule: "Tue, Thu - 1:00 PM",
    status: "Inactive",
  },
];



function SubjectDialog({ subject, onSubmit }) {
  const [formData, setFormData] = useState({
    name: subject?.name || "",
    code: subject?.code || "",
    description: subject?.description || "",
    grade: subject?.grade || "",
    teacher: subject?.teacher || "",
    duration: subject?.duration || "",
    schedule: subject?.schedule || "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!subject) {
      setFormData({
        name: "",
        code: "",
        description: "",
        grade: "",
        teacher: "",
        duration: "",
        schedule: "",
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {subject ? "Edit Subject" : "Add New Subject"}
          </h2>
          <p className="text-gray-600 mb-6">
            {subject ? "Update subject information" : "Create a new subject for the curriculum"}
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject Code
                </label>
                <input
                  id="code"
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  required
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                id="description"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="grade" className="block text-sm font-medium text-gray-700 mb-1">
                  Grade
                </label>
                <select
                  id="grade"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                >
                  <option value="">Select grade</option>
                  <option value="Grade 9">Grade 9</option>
                  <option value="Grade 10">Grade 10</option>
                  <option value="Grade 11">Grade 11</option>
                  <option value="Grade 12">Grade 12</option>
                </select>
              </div>
              <div>
                <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
                  Duration
                </label>
                <input
                  id="duration"
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="e.g., 45 mins"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="teacher" className="block text-sm font-medium text-gray-700 mb-1">
                Assigned Teacher
              </label>
              <input
                id="teacher"
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                value={formData.teacher}
                onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                required
              />
            </div>
            
            <div>
              <label htmlFor="schedule" className="block text-sm font-medium text-gray-700 mb-1">
                Schedule
              </label>
              <input
                id="schedule"
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                value={formData.schedule}
                onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                placeholder="e.g., Mon, Wed, Fri - 9:00 AM"
              />
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                onClick={() => onSubmit(null)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {subject ? "Update Subject" : "Add Subject"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState(mockSubjects);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterGrade, setFilterGrade] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);

  // Filter subjects based on search and filters
  const filteredSubjects = subjects.filter((subject) => {
    const matchesSearch =
      subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subject.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subject.teacher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = filterGrade === "all" || subject.grade === filterGrade;
    const matchesStatus = filterStatus === "all" || subject.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const handleAddSubject = (formData) => {
    if (!formData) {
      setIsAddDialogOpen(false);
      return;
    }
    const newSubject = {
      id: subjects.length + 1,
      ...formData,
      students: 0,
      status: "Active",
    };
    setSubjects([...subjects, newSubject]);
    setIsAddDialogOpen(false);
  };

  const handleEditSubject = (formData) => {
    if (!formData) {
      setEditingSubject(null);
      return;
    }
    setSubjects(
      subjects.map((subject) =>
        subject.id === editingSubject.id ? { ...subject, ...formData } : subject
      )
    );
    setEditingSubject(null);
  };

  const handleDeleteSubject = (id) => {
    setSubjects(subjects.filter((subject) => subject.id !== id));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Subject Management</h1>
            <p className="text-gray-600">Manage school subjects and curriculum</p>
          </div>
          <button
            className="flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            onClick={() => setIsAddDialogOpen(true)}
          >
            <FiPlus className="w-4 h-4 mr-2" />
            Add Subject
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Subjects</p>
                <p className="text-3xl font-bold text-gray-900">{subjects.length}</p>
              </div>
              <FiBookOpen className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Subjects</p>
                <p className="text-3xl font-bold text-green-600">
                  {subjects.filter((s) => s.status === "Active").length}
                </p>
              </div>
              <FiUsers className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Students</p>
                <p className="text-3xl font-bold text-purple-600">
                  {subjects.reduce((sum, s) => sum + s.students, 0)}
                </p>
              </div>
              <FiUsers className="w-8 h-8 text-purple-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Class Size</p>
                <p className="text-3xl font-bold text-orange-600">
                  {Math.round(
                    subjects.reduce((sum, s) => sum + s.students, 0) / subjects.length
                  )}
                </p>
              </div>
              <FiClock className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search subjects, codes, or teachers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <select
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
              className="w-full md:w-48 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Grades</option>
              <option value="Grade 9">Grade 9</option>
              <option value="Grade 10">Grade 10</option>
              <option value="Grade 11">Grade 11</option>
              <option value="Grade 12">Grade 12</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full md:w-48 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubjects.map((subject) => (
            <div
              key={subject.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{subject.name}</h3>
                    <p className="text-sm text-gray-500">
                      {subject.code} • {subject.grade}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      subject.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {subject.status}
                  </span>
                </div>
                <div className="space-y-3">
                  <p className="text-sm text-gray-600 line-clamp-2">{subject.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <FiUsers className="w-4 h-4 mr-2" />
                      <span className="font-medium">{subject.teacher}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <FiUsers className="w-4 h-4 mr-2" />
                      <span>{subject.students} students enrolled</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <FiClock className="w-4 h-4 mr-2" />
                      <span>
                        {subject.duration} • {subject.schedule}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3">
                    <button
                      className="flex items-center px-3 py-1 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      onClick={() => setEditingSubject(subject)}
                    >
                      <FiEdit className="w-4 h-4 mr-1" />
                      Edit
                    </button>
                    <button
                      className="flex items-center px-3 py-1 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-red-600 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      onClick={() => handleDeleteSubject(subject.id)}
                    >
                      <FiTrash2 className="w-4 h-4 mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSubjects.length === 0 && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-12 text-center">
              <FiBookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No subjects found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          </div>
        )}

        {isAddDialogOpen && <SubjectDialog onSubmit={handleAddSubject} />}
        {editingSubject && (
          <SubjectDialog subject={editingSubject} onSubmit={handleEditSubject} />
        )}
      </div>
    </DashboardLayout>
  );
}