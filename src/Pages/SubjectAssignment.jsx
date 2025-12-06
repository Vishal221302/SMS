"use client"

import { useState } from "react"
import { 
  FaPlus, 
  FaSearch, 
  FaEdit, 
  FaTrash, 
  FaFileAlt, 
  FaCalendarAlt, 
  FaUsers, 
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle
} from "react-icons/fa"
import { DashboardLayout } from "./DashboardLayout"

// Mock data for assignments
const mockAssignments = [
  {
    id: 1,
    title: "Quadratic Equations Worksheet",
    subject: "Mathematics",
    grade: "Grade 10",
    teacher: "Dr. Sarah Johnson",
    description: "Solve various quadratic equations using different methods",
    dueDate: "2024-01-25",
    assignedDate: "2024-01-18",
    totalMarks: 50,
    submissions: 28,
    totalStudents: 32,
    status: "Active",
    type: "Homework",
  },
  {
    id: 2,
    title: "Physics Lab Report - Pendulum",
    subject: "Physics",
    grade: "Grade 11",
    teacher: "Prof. Michael Chen",
    description: "Write a detailed lab report on pendulum motion experiments",
    dueDate: "2024-01-30",
    assignedDate: "2024-01-20",
    totalMarks: 100,
    submissions: 25,
    totalStudents: 28,
    status: "Active",
    type: "Lab Report",
  },
  {
    id: 3,
    title: "Shakespeare Essay",
    subject: "English Literature",
    grade: "Grade 12",
    teacher: "Ms. Emily Davis",
    description: "Analyze themes in Hamlet - 1500 words minimum",
    dueDate: "2024-01-20",
    assignedDate: "2024-01-10",
    totalMarks: 75,
    submissions: 25,
    totalStudents: 25,
    status: "Completed",
    type: "Essay",
  },
  {
    id: 4,
    title: "Chemical Bonding Quiz",
    subject: "Chemistry",
    grade: "Grade 10",
    teacher: "Dr. Robert Wilson",
    description: "Multiple choice quiz on ionic and covalent bonding",
    dueDate: "2024-01-22",
    assignedDate: "2024-01-15",
    totalMarks: 25,
    submissions: 30,
    totalStudents: 30,
    status: "Overdue",
    type: "Quiz",
  },
]

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState(mockAssignments)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterSubject, setFilterSubject] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingAssignment, setEditingAssignment] = useState(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  // Filter assignments based on search and filters
  const filteredAssignments = assignments.filter((assignment) => {
    const matchesSearch =
      assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.teacher.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSubject = filterSubject === "all" || assignment.subject === filterSubject
    const matchesStatus = filterStatus === "all" || assignment.status.toLowerCase() === filterStatus
    return matchesSearch && matchesSubject && matchesStatus
  })

  const handleAddAssignment = (formData) => {
    const newAssignment = {
      id: assignments.length + 1,
      ...formData,
      submissions: 0,
      totalStudents: 30,
      status: "Active",
      assignedDate: new Date().toISOString().split("T")[0],
    }
    setAssignments([...assignments, newAssignment])
    setIsAddDialogOpen(false)
  }

  const handleEditAssignment = (formData) => {
    setAssignments(
      assignments.map((assignment) =>
        assignment.id === editingAssignment.id ? { ...assignment, ...formData } : assignment
      )
    )
    setEditingAssignment(null)
    setIsDialogOpen(false)
  }

  const handleDeleteAssignment = (id) => {
    setAssignments(assignments.filter((assignment) => assignment.id !== id))
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Completed":
        return "bg-blue-100 text-blue-800"
      case "Overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "Active":
        return <FaClock className="w-4 h-4" />
      case "Completed":
        return <FaCheckCircle className="w-4 h-4" />
      case "Overdue":
        return <FaExclamationTriangle className="w-4 h-4" />
      default:
        return <FaFileAlt className="w-4 h-4" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Assignment Management</h1>
            <p className="text-gray-600">Create and manage student assignments</p>
          </div>
          <button
            onClick={() => setIsAddDialogOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
          >
            <FaPlus className="w-4 h-4 mr-2" />
            Create Assignment
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Assignments</p>
                <p className="text-3xl font-bold text-gray-900">{assignments.length}</p>
              </div>
              <FaFileAlt className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active</p>
                <p className="text-3xl font-bold text-green-600">
                  {assignments.filter((a) => a.status === "Active").length}
                </p>
              </div>
              <FaClock className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-blue-600">
                  {assignments.filter((a) => a.status === "Completed").length}
                </p>
              </div>
              <FaCheckCircle className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-3xl font-bold text-red-600">
                  {assignments.filter((a) => a.status === "Overdue").length}
                </p>
              </div>
              <FaExclamationTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search assignments, subjects, or teachers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Subjects</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="English Literature">English Literature</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          {filteredAssignments.map((assignment) => (
            <div key={assignment.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(assignment.status)} flex items-center gap-1`}>
                      {getStatusIcon(assignment.status)}
                      {assignment.status}
                    </span>
                    <span className="px-2 py-1 text-xs border border-gray-300 rounded-full">
                      {assignment.type}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <FaFileAlt className="w-4 h-4 mr-2" />
                      <span>
                        {assignment.subject} • {assignment.grade}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <FaUsers className="w-4 h-4 mr-2" />
                      <span>{assignment.teacher}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <FaCalendarAlt className="w-4 h-4 mr-2" />
                      <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <FaCheckCircle className="w-4 h-4 mr-2" />
                      <span>
                        {assignment.submissions}/{assignment.totalStudents} submitted
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{assignment.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>Total Marks: {assignment.totalMarks}</span>
                      <span>Assigned: {new Date(assignment.assignedDate).toLocaleDateString()}</span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingAssignment(assignment)
                          setIsDialogOpen(true)
                        }}
                        className="px-3 py-1 border border-gray-300 rounded-md text-sm flex items-center hover:bg-gray-50"
                      >
                        <FaEdit className="w-4 h-4 mr-1" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteAssignment(assignment.id)}
                        className="px-3 py-1 border border-gray-300 rounded-md text-sm flex items-center hover:bg-gray-50 text-red-600 hover:text-red-700"
                      >
                        <FaTrash className="w-4 h-4 mr-1" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAssignments.length === 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <FaFileAlt className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Add Assignment Dialog */}
        {isAddDialogOpen && (
          <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-xl font-bold mb-2">Create New Assignment</h2>
                <p className="text-gray-600 mb-6">Create a new assignment for students</p>
                
                <AssignmentForm 
                  onSubmit={handleAddAssignment} 
                  onClose={() => setIsAddDialogOpen(false)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Edit Assignment Dialog */}
        {isDialogOpen && editingAssignment && (
          <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-xl font-bold mb-2">Edit Assignment</h2>
                <p className="text-gray-600 mb-6">Update assignment details</p>
                
                <AssignmentForm 
                  assignment={editingAssignment}
                  onSubmit={handleEditAssignment} 
                  onClose={() => {
                    setEditingAssignment(null)
                    setIsDialogOpen(false)
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

function AssignmentForm({ assignment, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    title: assignment?.title || "",
    subject: assignment?.subject || "",
    grade: assignment?.grade || "",
    teacher: assignment?.teacher || "",
    description: assignment?.description || "",
    dueDate: assignment?.dueDate || "",
    totalMarks: assignment?.totalMarks || "",
    type: assignment?.type || "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Assignment Title
        </label>
        <input
          id="title"
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
            Subject
          </label>
          <select
            id="subject"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            required
          >
            <option value="">Select subject</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="English Literature">English Literature</option>
          </select>
        </div>
        <div>
          <label htmlFor="grade" className="block text-sm font-medium text-gray-700 mb-1">
            Grade
          </label>
          <select
            id="grade"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.grade}
            onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
            required
          >
            <option value="">Select grade</option>
            <option value="Grade 9">Grade 9</option>
            <option value="Grade 10">Grade 10</option>
            <option value="Grade 11">Grade 11</option>
            <option value="Grade 12">Grade 12</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="teacher" className="block text-sm font-medium text-gray-700 mb-1">
            Teacher
          </label>
          <input
            id="teacher"
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.teacher}
            onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
            required
          />
        </div>
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
            Assignment Type
          </label>
          <select
            id="type"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            required
          >
            <option value="">Select type</option>
            <option value="Homework">Homework</option>
            <option value="Quiz">Quiz</option>
            <option value="Essay">Essay</option>
            <option value="Lab Report">Lab Report</option>
            <option value="Project">Project</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
            Due Date
          </label>
          <input
            id="dueDate"
            type="date"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            required
          />
        </div>
        <div>
          <label htmlFor="totalMarks" className="block text-sm font-medium text-gray-700 mb-1">
            Total Marks
          </label>
          <input
            id="totalMarks"
            type="number"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.totalMarks}
            onChange={(e) => setFormData({ ...formData, totalMarks: e.target.value })}
            required
          />
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          {assignment ? "Update Assignment" : "Create Assignment"}
        </button>
      </div>
    </form>
  )
}