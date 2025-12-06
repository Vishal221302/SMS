
import React, { useState, useEffect } from "react"
import { FaFileAlt, FaClock, FaCheckCircle, FaExclamationCircle, FaCalendarAlt, FaDownload } from "react-icons/fa"
import StudentLayout from "./StudentsLayout"

export default function StudentAssignments() {
  const [assignmentsData, setAssignmentsData] = useState(null)

  useEffect(() => {
    // Simulate fetching assignments data
    const mockData = {
      stats: {
        total: 24,
        completed: 18,
        pending: 4,
        overdue: 2,
      },
      assignments: [
        {
          id: 1,
          title: "Quadratic Equations Problem Set",
          subject: "Mathematics",
          teacher: "Dr. Smith",
          assignedDate: "2024-01-10",
          dueDate: "2024-01-20",
          status: "pending",
          description: "Solve the given quadratic equations using different methods",
          maxMarks: 50,
          submittedMarks: null,
          attachments: ["problem_set.pdf"],
        },
        {
          id: 2,
          title: "Newton's Laws Lab Report",
          subject: "Physics",
          teacher: "Prof. Johnson",
          assignedDate: "2024-01-08",
          dueDate: "2024-01-18",
          status: "submitted",
          description: "Write a detailed lab report on Newton's laws experiment",
          maxMarks: 40,
          submittedMarks: 35,
          attachments: ["lab_instructions.pdf", "data_sheet.xlsx"],
        },
        {
          id: 3,
          title: "Chemical Bonding Essay",
          subject: "Chemistry",
          teacher: "Dr. Brown",
          assignedDate: "2024-01-05",
          dueDate: "2024-01-15",
          status: "graded",
          description: "Write an essay on different types of chemical bonding",
          maxMarks: 30,
          submittedMarks: 28,
          attachments: ["essay_guidelines.pdf"],
        },
        {
          id: 4,
          title: "Shakespeare Analysis",
          subject: "English",
          teacher: "Ms. Davis",
          assignedDate: "2024-01-12",
          dueDate: "2024-01-22",
          status: "pending",
          description: "Analyze the themes in Romeo and Juliet",
          maxMarks: 45,
          submittedMarks: null,
          attachments: ["analysis_template.docx"],
        },
        {
          id: 5,
          title: "Trigonometry Practice",
          subject: "Mathematics",
          teacher: "Dr. Smith",
          assignedDate: "2024-01-01",
          dueDate: "2024-01-10",
          status: "overdue",
          description: "Complete trigonometry practice problems",
          maxMarks: 25,
          submittedMarks: null,
          attachments: ["trig_problems.pdf"],
        },
      ],
    }
    setAssignmentsData(mockData)
  }, [])

  if (!assignmentsData) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your assignments...</p>
        </div>
      </div>
    )
  }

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

  const Badge = ({ children, variant = "default" }) => {
    const variants = {
      default: "bg-blue-100 text-blue-800",
      secondary: "bg-gray-100 text-gray-800",
      destructive: "bg-red-100 text-red-800",
      outline: "bg-white border border-gray-300 text-gray-800"
    }
    
    return (
      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center gap-1 ${variants[variant] || variants.default}`}>
        {children}
      </span>
    )
  }

  const Button = ({ children, variant = "default", size = "default", className = "", ...props }) => {
    const variants = {
      default: "bg-blue-600 hover:bg-blue-700 text-white",
      outline: "bg-white border border-gray-300 hover:bg-gray-50 text-gray-700",
      destructive: "bg-red-600 hover:bg-red-700 text-white"
    }
    
    const sizes = {
      default: "px-4 py-2 text-sm",
      sm: "px-3 py-1 text-xs"
    }
    
    return (
      <button
        className={`rounded-md font-medium transition-colors ${variants[variant] || variants.default} ${sizes[size] || sizes.default} ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  }

  const Tabs = ({ defaultValue, children, className = "" }) => {
    const [activeTab, setActiveTab] = useState(defaultValue)
    
    return (
      <div className={`space-y-4 ${className}`}>
        {React.Children.map(children, child => {
          if (child.type === TabsList) {
            return React.cloneElement(child, { activeTab, setActiveTab })
          }
          if (child.type === TabsContent) {
            return React.cloneElement(child, { activeTab })
          }
          return child
        })}
      </div>
    )
  }

  const TabsList = ({ children, activeTab, setActiveTab }) => {
    return (
      <div className="flex border-b border-gray-200">
        {React.Children.map(children, child => {
          return React.cloneElement(child, { activeTab, setActiveTab })
        })}
      </div>
    )
  }

  const TabsTrigger = ({ value, children, activeTab, setActiveTab }) => {
    return (
      <button
        onClick={() => setActiveTab(value)}
        className={`px-4 py-2 text-sm font-medium ${activeTab === value ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
      >
        {children}
      </button>
    )
  }

  const TabsContent = ({ value, children, activeTab }) => {
    return activeTab === value ? <div className="space-y-4">{children}</div> : null
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
      case "graded":
        return "default"
      case "submitted":
        return "secondary"
      case "pending":
        return "outline"
      case "overdue":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
      case "graded":
        return <FaCheckCircle className="h-4 w-4" />
      case "submitted":
        return <FaClock className="h-4 w-4" />
      case "overdue":
        return <FaExclamationCircle className="h-4 w-4" />
      default:
        return <FaFileAlt className="h-4 w-4" />
    }
  }

  const filterAssignments = (status) => {
    if (status === "all") return assignmentsData.assignments
    return assignmentsData.assignments.filter((assignment) => assignment.status === status)
  }

  const getDaysUntilDue = (dueDate) => {
    const due = new Date(dueDate)
    const today = new Date()
    const diffTime = due.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (<StudentLayout>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Assignments</h1>
          <p className="text-gray-600">Track and manage your assignments</p>
        </div>
        <div className="flex items-center gap-2">
          <FaFileAlt className="h-5 w-5 text-blue-600" />
          <span className="text-sm text-gray-600">Current Semester</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-2xl font-bold text-blue-600">{assignmentsData.stats.total}</p>
              </div>
              <FaFileAlt className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{assignmentsData.stats.completed}</p>
              </div>
              <FaCheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-orange-600">{assignmentsData.stats.pending}</p>
              </div>
              <FaClock className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-2xl font-bold text-red-600">{assignmentsData.stats.overdue}</p>
              </div>
              <FaExclamationCircle className="h-8 w-8 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Assignments List */}
      <Card>
        <CardHeader>
          <CardTitle>All Assignments</CardTitle>
          <CardDescription>View and manage your assignments by status</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="submitted">Submitted</TabsTrigger>
              <TabsTrigger value="graded">Graded</TabsTrigger>
              <TabsTrigger value="overdue">Overdue</TabsTrigger>
            </TabsList>

            {["all", "pending", "submitted", "graded", "overdue"].map((tab) => (
              <TabsContent key={tab} value={tab} className="space-y-4">
                {filterAssignments(tab).map((assignment) => (
                  <div key={assignment.id} className="border rounded-lg p-4 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{assignment.title}</h3>
                          <Badge variant={getStatusColor(assignment.status)}>
                            {getStatusIcon(assignment.status)}
                            {assignment.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                          <span className="flex items-center gap-1">
                            <FaFileAlt className="h-3 w-3" />
                            {assignment.subject}
                          </span>
                          <span>{assignment.teacher}</span>
                          <span className="flex items-center gap-1">
                            <FaCalendarAlt className="h-3 w-3" />
                            Due: {new Date(assignment.dueDate).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-gray-700 mb-3">{assignment.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span>Max Marks: {assignment.maxMarks}</span>
                          {assignment.submittedMarks && (
                            <span className="text-green-600">
                              Scored: {assignment.submittedMarks}/{assignment.maxMarks}
                            </span>
                          )}
                          {assignment.status === "pending" && (
                            <span
                              className={`${
                                getDaysUntilDue(assignment.dueDate) < 0
                                  ? "text-red-600"
                                  : getDaysUntilDue(assignment.dueDate) <= 2
                                    ? "text-orange-600"
                                    : "text-blue-600"
                              }`}
                            >
                              {getDaysUntilDue(assignment.dueDate) < 0
                                ? `${Math.abs(getDaysUntilDue(assignment.dueDate))} days overdue`
                                : `${getDaysUntilDue(assignment.dueDate)} days left`}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Attachments */}
                    {assignment.attachments.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Attachments:</p>
                        <div className="flex flex-wrap gap-2">
                          {assignment.attachments.map((attachment, index) => (
                            <Button key={index} variant="outline" size="sm" className="text-xs bg-transparent">
                              <FaDownload className="h-3 w-3 mr-1" />
                              {attachment}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2 pt-2 border-t">
                      {assignment.status === "pending" && <Button size="sm">Submit Assignment</Button>}
                      {assignment.status === "graded" && (
                        <Button variant="outline" size="sm">
                          View Feedback
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
    </StudentLayout>
  )
}