"use client"

import { useState, useEffect } from "react"
import { 
  FaBell, 
  FaSearch, 
  FaCalendarAlt, 
  FaThumbtack, 
  FaExclamationCircle, 
  FaInfoCircle, 
  FaCheckCircle 
} from "react-icons/fa"
import StudentLayout from "./StudentsLayout" 

export default function StudentNotices() {
  const [noticesData, setNoticesData] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  useEffect(() => {
    // Simulate fetching notices data
    const mockData = {
      stats: {
        total: 15,
        unread: 3,
        important: 5,
      },
      notices: [
        {
          id: 1,
          title: "Winter Break Schedule",
          content: "School will remain closed from February 1st to February 7th for winter break. Classes will resume on February 8th, 2024. Please ensure all pending assignments are submitted before the break.",
          category: "academic",
          priority: "high",
          date: "2024-01-15",
          author: "Principal Office",
          isPinned: true,
          isRead: false,
        },
        {
          id: 2,
          title: "Library Book Return Reminder",
          content: "All students are requested to return borrowed library books by January 25th, 2024. Late returns will incur a fine of ₹5 per day per book.",
          category: "general",
          priority: "medium",
          date: "2024-01-14",
          author: "Library Department",
          isPinned: false,
          isRead: true,
        },
        {
          id: 3,
          title: "Science Fair Registration Open",
          content: "Registration for the annual science fair is now open. Students can register their projects until January 30th. Contact the science department for more details.",
          category: "events",
          priority: "medium",
          date: "2024-01-12",
          author: "Science Department",
          isPinned: true,
          isRead: false,
        },
        {
          id: 4,
          title: "Parent-Teacher Meeting",
          content: "Parent-teacher meetings are scheduled for January 30th, 2024. Please inform your parents about the meeting schedule and ensure their attendance.",
          category: "academic",
          priority: "high",
          date: "2024-01-10",
          author: "Academic Office",
          isPinned: false,
          isRead: true,
        },
        {
          id: 5,
          title: "Sports Day Preparation",
          content: "Sports day practice sessions will begin from January 22nd. All participants must attend regular practice sessions. Contact the sports department for the schedule.",
          category: "sports",
          priority: "low",
          date: "2024-01-08",
          author: "Sports Department",
          isPinned: false,
          isRead: false,
        },
      ],
    }
    setNoticesData(mockData)
  }, [])

  if (!noticesData) {
    return (
      <StudentLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading notices...</p>
          </div>
        </div>
      </StudentLayout>
    )
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-blue-100 text-blue-800"
      case "low":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "high":
        return <FaExclamationCircle className="h-4 w-4" />
      case "medium":
        return <FaInfoCircle className="h-4 w-4" />
      case "low":
        return <FaCheckCircle className="h-4 w-4" />
      default:
        return <FaBell className="h-4 w-4" />
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case "academic":
        return "bg-blue-100 text-blue-800"
      case "events":
        return "bg-green-100 text-green-800"
      case "sports":
        return "bg-orange-100 text-orange-800"
      case "general":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredNotices = noticesData.notices.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || notice.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const markAsRead = (noticeId) => {
    setNoticesData((prev) => ({
      ...prev,
      notices: prev.notices.map((notice) => 
        notice.id === noticeId ? { ...notice, isRead: true } : notice
      ),
    }))
  }

  return (
    <StudentLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">School Notices</h1>
            <p className="text-gray-600">Stay updated with important announcements</p>
          </div>
          <div className="flex items-center gap-2">
            <FaBell className="h-5 w-5 text-blue-600" />
            <span className="text-sm text-gray-600">{noticesData.stats.unread} unread</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Notices</p>
                <p className="text-2xl font-bold text-blue-600">{noticesData.stats.total}</p>
              </div>
              <FaBell className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Unread</p>
                <p className="text-2xl font-bold text-orange-600">{noticesData.stats.unread}</p>
              </div>
              <FaExclamationCircle className="h-8 w-8 text-orange-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Important</p>
                <p className="text-2xl font-bold text-red-600">{noticesData.stats.important}</p>
              </div>
              <FaThumbtack className="h-8 w-8 text-red-600" />
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <FaSearch className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search notices..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                className={`px-3 py-1 text-sm rounded-md ${
                  selectedCategory === "all" 
                    ? "bg-blue-600 text-white" 
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setSelectedCategory("all")}
              >
                All
              </button>
              <button
                className={`px-3 py-1 text-sm rounded-md ${
                  selectedCategory === "academic" 
                    ? "bg-blue-600 text-white" 
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setSelectedCategory("academic")}
              >
                Academic
              </button>
              <button
                className={`px-3 py-1 text-sm rounded-md ${
                  selectedCategory === "events" 
                    ? "bg-blue-600 text-white" 
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setSelectedCategory("events")}
              >
                Events
              </button>
              <button
                className={`px-3 py-1 text-sm rounded-md ${
                  selectedCategory === "sports" 
                    ? "bg-blue-600 text-white" 
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setSelectedCategory("sports")}
              >
                Sports
              </button>
            </div>
          </div>
        </div>

        {/* Notices List */}
        <div className="space-y-4">
          {filteredNotices.map((notice) => (
            <div
              key={notice.id}
              className={`bg-white rounded-lg shadow overflow-hidden ${
                !notice.isRead ? "border-l-4 border-l-blue-600 bg-blue-50/30" : ""
              } ${notice.isPinned ? "border-t-2 border-t-yellow-400" : ""}`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {notice.isPinned && <FaThumbtack className="h-4 w-4 text-yellow-600" />}
                      <h3 className={`text-lg font-semibold ${!notice.isRead ? "font-bold" : ""}`}>
                        {notice.title}
                      </h3>
                      {!notice.isRead && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <FaCalendarAlt className="h-3 w-3" />
                        {new Date(notice.date).toLocaleDateString()}
                      </span>
                      <span>{notice.author}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(notice.category)}`}>
                        {notice.category}
                      </span>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full flex items-center gap-1 ${getPriorityColor(notice.priority)}`}>
                    {getPriorityIcon(notice.priority)}
                    {notice.priority}
                  </span>
                </div>
              </div>
              <div className="px-6 pb-6">
                <p className="text-gray-700 mb-4">{notice.content}</p>
                <div className="flex gap-2">
                  {!notice.isRead && (
                    <button
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                      onClick={() => markAsRead(notice.id)}
                    >
                      Mark as Read
                    </button>
                  )}
                  <button className="px-3 py-1 bg-white border border-gray-300 text-gray-700 text-sm rounded-md hover:bg-gray-50">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </StudentLayout>
  )
}