"use client"

import { useState, useEffect } from "react"
import { 
  FaUser, 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaCalendarAlt, 
  FaDownload, 
  FaEye, 
  FaFileAlt,
  FaImage,
  FaAward
} from "react-icons/fa"
import StudentLayout from "./StudentsLayout" 

export default function StudentProfile() {
  const [studentData, setStudentData] = useState(null)
  const [activeTab, setActiveTab] = useState("personal")

  useEffect(() => {
    // Simulate fetching student profile data
    const mockData = {
      personalInfo: {
        name: "John Doe",
        studentId: "STU001",
        rollNumber: "15",
        class: "10th Grade",
        section: "A",
        dateOfBirth: "2008-05-15",
        gender: "Male",
        bloodGroup: "O+",
        admissionDate: "2020-04-01",
        profileImage: "/placeholder.svg?height=150&width=150",
      },
      contactInfo: {
        email: "john.doe@school.edu",
        phone: "+91 9876543210",
        address: "123 Main Street, City, State - 123456",
        emergencyContact: {
          name: "Jane Doe",
          relation: "Mother",
          phone: "+91 9876543211",
        },
      },
      parentInfo: {
        father: {
          name: "Robert Doe",
          occupation: "Engineer",
          phone: "+91 9876543212",
          email: "robert.doe@email.com",
        },
        mother: {
          name: "Jane Doe",
          occupation: "Teacher",
          phone: "+91 9876543211",
          email: "jane.doe@email.com",
        },
      },
      documents: [
        {
          id: 1,
          name: "Student ID Card",
          type: "ID",
          uploadDate: "2024-01-10",
          size: "2.5 MB",
          format: "PDF",
          status: "active",
        },
        {
          id: 2,
          name: "Birth Certificate",
          type: "Certificate",
          uploadDate: "2024-01-08",
          size: "1.8 MB",
          format: "PDF",
          status: "verified",
        },
        {
          id: 3,
          name: "Previous School Certificate",
          type: "Certificate",
          uploadDate: "2024-01-05",
          size: "3.2 MB",
          format: "PDF",
          status: "verified",
        },
        {
          id: 4,
          name: "Medical Certificate",
          type: "Medical",
          uploadDate: "2024-01-03",
          size: "1.5 MB",
          format: "PDF",
          status: "active",
        },
        {
          id: 5,
          name: "Passport Photo",
          type: "Photo",
          uploadDate: "2024-01-01",
          size: "500 KB",
          format: "JPG",
          status: "active",
        },
      ],
    }
    setStudentData(mockData)
  }, [])

  if (!studentData) {
    return (
      <StudentLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your profile...</p>
          </div>
        </div>
      </StudentLayout>
    )
  }

  const getDocumentIcon = (type) => {
    switch (type) {
      case "Photo":
        return <FaImage className="h-5 w-5" />
      case "Certificate":
        return <FaAward className="h-5 w-5" />
      default:
        return <FaFileAlt className="h-5 w-5" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-800"
      case "active":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <StudentLayout>
      <div className="p-6 space-y-6">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-6 text-white">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center">
              <img
                src={studentData.personalInfo.profileImage || "/placeholder.svg"}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{studentData.personalInfo.name}</h1>
              <p className="text-blue-100">
                Student ID: {studentData.personalInfo.studentId} | Roll No: {studentData.personalInfo.rollNumber}
              </p>
              <p className="text-blue-100">
                {studentData.personalInfo.class} - Section {studentData.personalInfo.section}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            className={`px-4 py-2 font-medium ${activeTab === "personal" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("personal")}
          >
            Personal Info
          </button>
          <button
            className={`px-4 py-2 font-medium ${activeTab === "contact" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("contact")}
          >
            Contact & Family
          </button>
          <button
            className={`px-4 py-2 font-medium ${activeTab === "documents" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("documents")}
          >
            Documents
          </button>
        </div>

        {/* Personal Information Tab */}
        {activeTab === "personal" && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FaUser className="h-5 w-5" />
                Personal Information
              </h2>
              <p className="text-gray-600 mb-4">Your basic personal details</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Full Name</label>
                    <p className="text-lg font-medium">{studentData.personalInfo.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Date of Birth</label>
                    <p className="text-lg font-medium">
                      {new Date(studentData.personalInfo.dateOfBirth).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Gender</label>
                    <p className="text-lg font-medium">{studentData.personalInfo.gender}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Blood Group</label>
                    <p className="text-lg font-medium">{studentData.personalInfo.bloodGroup}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Student ID</label>
                    <p className="text-lg font-medium">{studentData.personalInfo.studentId}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Class & Section</label>
                    <p className="text-lg font-medium">
                      {studentData.personalInfo.class} - {studentData.personalInfo.section}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Roll Number</label>
                    <p className="text-lg font-medium">{studentData.personalInfo.rollNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Admission Date</label>
                    <p className="text-lg font-medium">
                      {new Date(studentData.personalInfo.admissionDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contact & Family Tab */}
        {activeTab === "contact" && (
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaPhone className="h-5 w-5" />
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <FaEnvelope className="h-5 w-5 text-gray-400" />
                      <div>
                        <label className="text-sm font-medium text-gray-600">Email</label>
                        <p className="font-medium">{studentData.contactInfo.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaPhone className="h-5 w-5 text-gray-400" />
                      <div>
                        <label className="text-sm font-medium text-gray-600">Phone</label>
                        <p className="font-medium">{studentData.contactInfo.phone}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <FaMapMarkerAlt className="h-5 w-5 text-gray-400 mt-1" />
                      <div>
                        <label className="text-sm font-medium text-gray-600">Address</label>
                        <p className="font-medium">{studentData.contactInfo.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Parent Information */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h2 className="text-xl font-bold">Parent Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                  {/* Father Info */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Father's Details</h4>
                    <div className="space-y-2">
                      <div>
                        <label className="text-sm font-medium text-gray-600">Name</label>
                        <p className="font-medium">{studentData.parentInfo.father.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Occupation</label>
                        <p className="font-medium">{studentData.parentInfo.father.occupation}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Phone</label>
                        <p className="font-medium">{studentData.parentInfo.father.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Email</label>
                        <p className="font-medium">{studentData.parentInfo.father.email}</p>
                      </div>
                    </div>
                  </div>

                  {/* Mother Info */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Mother's Details</h4>
                    <div className="space-y-2">
                      <div>
                        <label className="text-sm font-medium text-gray-600">Name</label>
                        <p className="font-medium">{studentData.parentInfo.mother.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Occupation</label>
                        <p className="font-medium">{studentData.parentInfo.mother.occupation}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Phone</label>
                        <p className="font-medium">{studentData.parentInfo.mother.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Email</label>
                        <p className="font-medium">{studentData.parentInfo.mother.email}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="mt-6 p-4 bg-red-50 rounded-lg">
                  <h4 className="font-semibold text-red-900 mb-3">Emergency Contact</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-red-700">Name</label>
                      <p className="font-medium text-red-900">{studentData.contactInfo.emergencyContact.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-red-700">Relation</label>
                      <p className="font-medium text-red-900">{studentData.contactInfo.emergencyContact.relation}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-red-700">Phone</label>
                      <p className="font-medium text-red-900">{studentData.contactInfo.emergencyContact.phone}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === "documents" && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FaFileAlt className="h-5 w-5" />
                My Documents
              </h2>
              <p className="text-gray-600 mb-4">View and download your uploaded documents</p>
              <div className="space-y-4">
                {studentData.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-100 rounded-lg text-blue-600">{getDocumentIcon(doc.type)}</div>
                      <div>
                        <h4 className="font-medium">{doc.name}</h4>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <FaCalendarAlt className="h-3 w-3" />
                            {new Date(doc.uploadDate).toLocaleDateString()}
                          </span>
                          <span>{doc.size}</span>
                          <span>{doc.format}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(doc.status)}`}>
                        {doc.status}
                      </span>
                      <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-300 rounded-md text-sm flex items-center gap-1 hover:bg-gray-50">
                          <FaEye className="h-3 w-3" />
                          View
                        </button>
                        <button className="px-3 py-1 border border-gray-300 rounded-md text-sm flex items-center gap-1 hover:bg-gray-50">
                          <FaDownload className="h-3 w-3" />
                          Download
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </StudentLayout>
  )
}