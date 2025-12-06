"use client"

import { useState } from "react";
import { FaSearch, FaThumbtack, FaCalendarAlt, FaUsers, FaExclamationCircle, FaInfoCircle, FaCheckCircle, FaClock, FaEye, FaFilter } from "react-icons/fa";

import { DashboardLayout } from "../DashboardLayout";

const Button = ({ children, onClick, className = "", variant = "default", size = "default", ...props }) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const variantClasses = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-700",
  };
  const sizeClasses = {
    default: "px-4 py-2 text-sm",
    sm: "px-3 py-1.5 text-xs",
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

const Input = ({ className = "", ...props }) => {
  return (
    <input
      className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
};

const Label = ({ children, className = "", ...props }) => {
  return (
    <label
      className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}
      {...props}
    >
      {children}
    </label>
  );
};

const Select = ({ value, onValueChange, children, className = "", ...props }) => {
  return (
    <select
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
};

const SelectTrigger = ({ children, className = "", ...props }) => {
  return (
    <div className={`relative ${className}`} {...props}>
      {children}
    </div>
  );
};

const SelectValue = ({ placeholder }) => {
  return <span>{placeholder}</span>;
};

const SelectContent = ({ children }) => {
  return (
    <div className="absolute z-50 min-w-[8rem] overflow-hidden rounded-md border border-gray-200 bg-white shadow-md animate-in fade-in-80">
      {children}
    </div>
  );
};

const SelectItem = ({ value, children }) => {
  return <option value={value}>{children}</option>;
};

const Badge = ({ children, variant = "default", className = "", ...props }) => {
  const variantClasses = {
    default: "bg-gray-100 text-gray-800",
    outline: "border border-gray-300 bg-white text-gray-700",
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

const Card = ({ children, className = "" }) => {
  return (
    <div className={`rounded-lg border border-gray-200 bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
};

const CardContent = ({ children, className = "" }) => {
  return (
    <div className={`p-6 ${className}`}>
      {children}
    </div>
  );
};

const mockNotices = [
  {
    id: "1",
    title: "School Closure Due to Weather",
    content:
      "Due to severe weather conditions, the school will remain closed tomorrow, January 16th, 2024. All classes, activities, and after-school programs are cancelled. Please stay safe and warm. Regular classes will resume on January 17th, 2024, weather permitting. For updates, please check our website or contact the main office.",
    type: "urgent",
    priority: "high",
    targetAudience: ["students", "parents", "teachers"],
    author: "Principal Office",
    createdAt: "2024-01-15",
    expiryDate: "2024-01-17",
    status: "published",
    isPinned: true,
    views: 245,
  },
  {
    id: "2",
    title: "Parent-Teacher Meeting Schedule",
    content:
      "Parent-teacher meetings for Grade 10 students will be held on Saturday, January 20th, 2024, from 9:00 AM to 4:00 PM in the school auditorium. Please book your time slots in advance through the school portal or by calling the main office. Each meeting will be allocated 15 minutes. Bring your child's progress report and any questions you may have about their academic performance.",
    type: "academic",
    priority: "medium",
    targetAudience: ["parents", "teachers"],
    author: "Academic Office",
    createdAt: "2024-01-10",
    expiryDate: "2024-01-21",
    status: "published",
    isPinned: false,
    views: 156,
  },
  {
    id: "3",
    title: "Annual Sports Day Registration Open",
    content:
      "Registration for our Annual Sports Day 2024 is now open! The event will be held on February 15th, 2024, at the school sports complex. Students can register for various events including track and field, swimming, basketball, and football. Registration deadline is February 1st, 2024. Contact the sports department for more information and registration forms.",
    type: "event",
    priority: "medium",
    targetAudience: ["students", "parents"],
    author: "Sports Department",
    createdAt: "2024-01-08",
    expiryDate: "2024-02-15",
    status: "published",
    isPinned: false,
    views: 89,
  },
  {
    id: "4",
    title: "Library Extended Hours During Exams",
    content:
      "The school library will have extended hours during the upcoming examination period (January 22nd - February 5th, 2024). The library will be open from 7:00 AM to 9:00 PM on weekdays and 8:00 AM to 6:00 PM on weekends. Additional study spaces and resources will be available. Please bring your student ID for access.",
    type: "academic",
    priority: "low",
    targetAudience: ["students"],
    author: "Library Department",
    createdAt: "2024-01-12",
    expiryDate: "2024-02-06",
    status: "published",
    isPinned: false,
    views: 67,
  },
  {
    id: "5",
    title: "Science Fair 2024 - Call for Participation",
    content:
      "We are excited to announce the Annual Science Fair 2024! Students from grades 6-12 are invited to participate by submitting their innovative science projects. The fair will be held on March 10th, 2024. Project submission deadline is February 20th, 2024. Prizes will be awarded in various categories. Contact the science department for guidelines and registration.",
    type: "event",
    priority: "medium",
    targetAudience: ["students", "parents"],
    author: "Science Department",
    createdAt: "2024-01-14",
    expiryDate: "2024-03-11",
    status: "published",
    isPinned: true,
    views: 123,
  },
];

const noticeTypes = [
  { value: "urgent", label: "Urgent", color: "bg-red-100 text-red-800 border-red-200", icon: FaExclamationCircle },
  { value: "general", label: "General", color: "bg-blue-100 text-blue-800 border-blue-200", icon: FaInfoCircle },
  { value: "academic", label: "Academic", color: "bg-green-100 text-green-800 border-green-200", icon: FaCheckCircle },
  { value: "event", label: "Event", color: "bg-purple-100 text-purple-800 border-purple-200", icon: FaCalendarAlt },
];

const priorityColors = {
  high: "border-l-red-500",
  medium: "border-l-yellow-500",
  low: "border-l-green-500",
};

export default function NoticeDisplay() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterAudience, setFilterAudience] = useState("all");

  // Only show published notices
  const publishedNotices = mockNotices.filter((notice) => notice.status === "published");

  const filteredNotices = publishedNotices.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || notice.type === filterType;
    const matchesAudience = filterAudience === "all" || notice.targetAudience.includes(filterAudience);
    return matchesSearch && matchesType && matchesAudience;
  });

  // Separate pinned and regular notices
  const pinnedNotices = filteredNotices.filter((notice) => notice.isPinned);
  const regularNotices = filteredNotices.filter((notice) => !notice.isPinned);

  const getTypeConfig = (type) => {
    return noticeTypes.find((t) => t.value === type) || noticeTypes[1];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const isExpiringSoon = (expiryDate) => {
    const expiry = new Date(expiryDate);
    const today = new Date();
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3 && diffDays > 0;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">School Notice Board</h1>
          <p className="text-gray-600">Stay updated with the latest school announcements and events</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-700">{publishedNotices.length}</div>
              <div className="text-sm text-blue-600">Active Notices</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-700">
                {publishedNotices.filter((n) => n.type === "urgent").length}
              </div>
              <div className="text-sm text-red-600">Urgent Notices</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-700">
                {publishedNotices.filter((n) => n.type === "event").length}
              </div>
              <div className="text-sm text-purple-600">Upcoming Events</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-700">
                {publishedNotices.filter((n) => n.isPinned).length}
              </div>
              <div className="text-sm text-green-600">Pinned Notices</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-lg border">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search notices..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {noticeTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterAudience} onValueChange={setFilterAudience}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by audience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Audiences</SelectItem>
              <SelectItem value="students">Students</SelectItem>
              <SelectItem value="parents">Parents</SelectItem>
              <SelectItem value="teachers">Teachers</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Pinned Notices */}
        {pinnedNotices.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FaThumbtack className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Pinned Notices</h2>
            </div>
            <div className="space-y-4">
              {pinnedNotices.map((notice) => {
                const typeConfig = getTypeConfig(notice.type);
                const TypeIcon = typeConfig.icon;

                return (
                  <Card
                    key={notice.id}
                    className={`border-l-4 ${priorityColors[notice.priority]} bg-gradient-to-r from-blue-50/30 to-transparent`}
                  >
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <FaThumbtack className="w-4 h-4 text-blue-600" />
                              <h3 className="text-xl font-semibold text-gray-900">{notice.title}</h3>
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                              <Badge className={typeConfig.color}>
                                <TypeIcon className="w-3 h-3 mr-1" />
                                {typeConfig.label}
                              </Badge>
                              {isExpiringSoon(notice.expiryDate) && (
                                <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                                  <FaClock className="w-3 h-3 mr-1" />
                                  Expires Soon
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="prose prose-sm max-w-none">
                          <p className="text-gray-700 leading-relaxed">{notice.content}</p>
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t">
                          <div className="flex items-center gap-4">
                            <span>By {notice.author}</span>
                            <span>•</span>
                            <span>{formatDate(notice.createdAt)}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <FaUsers className="w-3 h-3" />
                              {notice.targetAudience.join(", ")}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FaEye className="w-3 h-3" />
                            <span>{notice.views} views</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Regular Notices */}
        {regularNotices.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">Recent Notices</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {regularNotices.map((notice) => {
                const typeConfig = getTypeConfig(notice.type);
                const TypeIcon = typeConfig.icon;

                return (
                  <Card
                    key={notice.id}
                    className={`border-l-4 ${priorityColors[notice.priority]} hover:shadow-md transition-shadow`}
                  >
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{notice.title}</h3>
                          <div className="flex items-center gap-2 mb-3">
                            <Badge className={typeConfig.color}>
                              <TypeIcon className="w-3 h-3 mr-1" />
                              {typeConfig.label}
                            </Badge>
                            {isExpiringSoon(notice.expiryDate) && (
                              <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                                <FaClock className="w-3 h-3 mr-1" />
                                Expires Soon
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div className="prose prose-sm max-w-none">
                          <p className="text-gray-700 leading-relaxed line-clamp-4">{notice.content}</p>
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t">
                          <div className="flex items-center gap-2">
                            <span>{notice.author}</span>
                            <span>•</span>
                            <span>{formatDate(notice.createdAt)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FaEye className="w-3 h-3" />
                            <span>{notice.views}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* No Results */}
        {filteredNotices.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                  <FaFilter className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">No notices found</h3>
                  <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}