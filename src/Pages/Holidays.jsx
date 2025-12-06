"use client";

import { useState, useEffect, useRef } from "react";
import {
  Plus,
  Search,
  Calendar,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Clock,
  MapPin,
} from "lucide-react";
import { DashboardLayout } from "./DashboardLayout";

const Holidays = () => {
  // Mock data
  const mockHolidays = [
    {
      id: "1",
      name: "New Year's Day",
      description: "Celebration of the new year",
      startDate: "2024-01-01",
      endDate: "2024-01-01",
      type: "national",
      status: "completed",
      isRecurring: true,
    },
    {
      id: "2",
      name: "Spring Break",
      description: "Week-long spring vacation for students and staff",
      startDate: "2024-03-25",
      endDate: "2024-03-29",
      type: "school",
      status: "upcoming",
      location: "All Campuses",
      isRecurring: true,
    },
    {
      id: "3",
      name: "Independence Day",
      description: "National independence celebration",
      startDate: "2024-07-04",
      endDate: "2024-07-04",
      type: "national",
      status: "upcoming",
      isRecurring: true,
    },
    {
      id: "4",
      name: "Annual Sports Day",
      description: "School-wide sports competition and celebration",
      startDate: "2024-04-15",
      endDate: "2024-04-16",
      type: "school",
      status: "upcoming",
      location: "Main Campus",
      isRecurring: true,
    },
  ];

  // State management
  const [holidays, setHolidays] = useState(mockHolidays);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedHoliday, setSelectedHoliday] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    type: "school",
    location: "",
    isRecurring: false,
  });

  // Filter holidays
  const filteredHolidays = holidays.filter((holiday) => {
    const matchesSearch =
      holiday.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      holiday.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || holiday.type === filterType;
    const matchesStatus = filterStatus === "all" || holiday.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Helper functions
  const getStatusBadge = (status) => {
    const variants = {
      upcoming: "bg-blue-100 text-blue-800",
      ongoing: "bg-green-100 text-green-800",
      completed: "bg-gray-100 text-gray-800",
    };
    return variants[status] || "";
  };

  const getTypeBadge = (type) => {
    const variants = {
      national: "bg-red-100 text-red-800",
      school: "bg-blue-100 text-blue-800",
      religious: "bg-purple-100 text-purple-800",
      cultural: "bg-orange-100 text-orange-800",
    };
    return variants[type] || "";
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1 ? "1 day" : `${diffDays} days`;
  };

  // Event handlers
  const handleAddHoliday = () => {
    const newHoliday = {
      id: Date.now().toString(),
      ...formData,
      status:
        new Date(formData.startDate) > new Date()
          ? "upcoming"
          : new Date(formData.endDate) < new Date()
          ? "completed"
          : "ongoing",
    };
    setHolidays([...holidays, newHoliday]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditHoliday = () => {
    if (!selectedHoliday) return;
    const updatedHolidays = holidays.map((holiday) =>
      holiday.id === selectedHoliday.id
        ? {
            ...holiday,
            ...formData,
            status:
              new Date(formData.startDate) > new Date()
                ? "upcoming"
                : new Date(formData.endDate) < new Date()
                ? "completed"
                : "ongoing",
          }
        : holiday
    );
    setHolidays(updatedHolidays);
    setIsEditDialogOpen(false);
    resetForm();
  };

  const handleDeleteHoliday = (id) => {
    setHolidays(holidays.filter((holiday) => holiday.id !== id));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      startDate: "",
      endDate: "",
      type: "school",
      location: "",
      isRecurring: false,
    });
    setSelectedHoliday(null);
  };

  const openEditDialog = (holiday) => {
    setSelectedHoliday(holiday);
    setFormData({
      name: holiday.name,
      description: holiday.description,
      startDate: holiday.startDate,
      endDate: holiday.endDate,
      type: holiday.type,
      location: holiday.location || "",
      isRecurring: holiday.isRecurring,
    });
    setIsEditDialogOpen(true);
  };

  const openViewDialog = (holiday) => {
    setSelectedHoliday(holiday);
    setIsViewDialogOpen(true);
  };

  // Custom Dropdown Component
  const DropdownMenu = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setIsOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, []);

    return (
      <div ref={dropdownRef} className="relative">
        {children(isOpen, setIsOpen)}
      </div>
    );
  };

    return (
      <DashboardLayout>
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div className="mb-4 md:mb-0">
            <h1 className="text-2xl font-bold text-gray-900">Holiday Management</h1>
            <p className="text-gray-600">Manage school holidays and events</p>
          </div>
          <button
            onClick={() => setIsAddDialogOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Holiday
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Holidays Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-500">Total Holidays</h3>
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
            <p className="text-2xl font-bold mt-2">{holidays.length}</p>
          </div>

          {/* Upcoming Holidays Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-500">Upcoming</h3>
              <Clock className="h-5 w-5 text-gray-400" />
            </div>
            <p className="text-2xl font-bold mt-2">
              {holidays.filter((h) => h.status === "upcoming").length}
            </p>
          </div>

          {/* Ongoing Holidays Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-500">Ongoing</h3>
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
            <p className="text-2xl font-bold mt-2">
              {holidays.filter((h) => h.status === "ongoing").length}
            </p>
          </div>

          {/* School Holidays Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-500">School Holidays</h3>
              <MapPin className="h-5 w-5 text-gray-400" />
            </div>
            <p className="text-2xl font-bold mt-2">
              {holidays.filter((h) => h.type === "school").length}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search holidays..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full sm:w-48 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            <option value="national">National</option>
            <option value="school">School</option>
            <option value="religious">Religious</option>
            <option value="cultural">Cultural</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full sm:w-48 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="upcoming">Upcoming</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Holidays Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHolidays.map((holiday) => (
            <div
              key={holiday.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {holiday.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${getTypeBadge(
                          holiday.type
                        )}`}
                      >
                        {holiday.type}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${getStatusBadge(
                          holiday.status
                        )}`}
                      >
                        {holiday.status}
                      </span>
                    </div>
                  </div>
                  <DropdownMenu>
                    {(isOpen, setIsOpen) => (
                      <>
                        <button
                          className="p-1 rounded-md hover:bg-gray-100"
                          onClick={() => setIsOpen(!isOpen)}
                        >
                          <MoreHorizontal className="h-5 w-5 text-gray-500" />
                        </button>
                        {isOpen && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                            <button
                              onClick={() => {
                                setIsOpen(false);
                                openViewDialog(holiday);
                              }}
                              className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </button>
                            <button
                              onClick={() => {
                                setIsOpen(false);
                                openEditDialog(holiday);
                              }}
                              className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </button>
                            <button
                              onClick={() => {
                                setIsOpen(false);
                                handleDeleteHoliday(holiday.id);
                              }}
                              className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </DropdownMenu>
                </div>
                <p className="text-gray-600 text-sm mb-4">{holiday.description}</p>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span>
                      {formatDate(holiday.startDate)}
                      {holiday.startDate !== holiday.endDate &&
                        ` - ${formatDate(holiday.endDate)}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span>{getDuration(holiday.startDate, holiday.endDate)}</span>
                  </div>
                  {holiday.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span>{holiday.location}</span>
                    </div>
                  )}
                  {holiday.isRecurring && (
                    <span className="inline-block text-xs px-2 py-1 rounded border border-gray-300">
                      Recurring
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredHolidays.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No holidays found
            </h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Add Holiday Dialog */}
        {isAddDialogOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Add New Holiday</h2>
                <button
                  onClick={() => setIsAddDialogOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  &times;
                </button>
              </div>
              <p className="text-gray-600 mb-6">
                Create a new holiday or event for the school calendar.
              </p>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Holiday Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter holiday name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Description
                  </label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Enter holiday description"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="startDate"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Start Date
                    </label>
                    <input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) =>
                        setFormData({ ...formData, startDate: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="endDate"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      End Date
                    </label>
                    <input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) =>
                        setFormData({ ...formData, endDate: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="type"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Holiday Type
                  </label>
                  <select
                    id="type"
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="school">School</option>
                    <option value="national">National</option>
                    <option value="religious">Religious</option>
                    <option value="cultural">Cultural</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Location (Optional)
                  </label>
                  <input
                    id="location"
                    type="text"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    placeholder="Enter location"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isRecurring"
                    checked={formData.isRecurring}
                    onChange={(e) =>
                      setFormData({ ...formData, isRecurring: e.target.checked })
                    }
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="isRecurring"
                    className="ml-2 block text-sm text-gray-700"
                  >
                    Recurring holiday
                  </label>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setIsAddDialogOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddHoliday}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Add Holiday
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Holiday Dialog */}
        {isEditDialogOpen && selectedHoliday && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Edit Holiday</h2>
                <button
                  onClick={() => setIsEditDialogOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  &times;
                </button>
              </div>
              <p className="text-gray-600 mb-6">Update the holiday information.</p>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="edit-name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Holiday Name
                  </label>
                  <input
                    id="edit-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter holiday name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-description"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Description
                  </label>
                  <textarea
                    id="edit-description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Enter holiday description"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="edit-startDate"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Start Date
                    </label>
                    <input
                      id="edit-startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) =>
                        setFormData({ ...formData, startDate: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="edit-endDate"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      End Date
                    </label>
                    <input
                      id="edit-endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) =>
                        setFormData({ ...formData, endDate: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="edit-type"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Holiday Type
                  </label>
                  <select
                    id="edit-type"
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="school">School</option>
                    <option value="national">National</option>
                    <option value="religious">Religious</option>
                    <option value="cultural">Cultural</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="edit-location"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Location (Optional)
                  </label>
                  <input
                    id="edit-location"
                    type="text"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    placeholder="Enter location"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="edit-isRecurring"
                    checked={formData.isRecurring}
                    onChange={(e) =>
                      setFormData({ ...formData, isRecurring: e.target.checked })
                    }
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="edit-isRecurring"
                    className="ml-2 block text-sm text-gray-700"
                  >
                    Recurring holiday
                  </label>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setIsEditDialogOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditHoliday}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Update Holiday
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View Holiday Dialog */}
        {isViewDialogOpen && selectedHoliday && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">{selectedHoliday.name}</h2>
                <button
                  onClick={() => setIsViewDialogOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  &times;
                </button>
              </div>
              <p className="text-gray-600 mb-6">Holiday Details</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedHoliday.description}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Start Date
                    </label>
                    <p className="text-sm text-gray-600 mt-1">
                      {formatDate(selectedHoliday.startDate)}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      End Date
                    </label>
                    <p className="text-sm text-gray-600 mt-1">
                      {formatDate(selectedHoliday.endDate)}
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    {getDuration(selectedHoliday.startDate, selectedHoliday.endDate)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Type
                    </label>
                    <div className="mt-1">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${getTypeBadge(
                          selectedHoliday.type
                        )}`}
                      >
                        {selectedHoliday.type}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <div className="mt-1">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${getStatusBadge(
                          selectedHoliday.status
                        )}`}
                      >
                        {selectedHoliday.status}
                      </span>
                    </div>
                  </div>
                </div>
                {selectedHoliday.location && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location
                    </label>
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedHoliday.location}
                    </p>
                  </div>
                )}
                {selectedHoliday.isRecurring && (
                  <div>
                    <span className="inline-block text-xs px-2 py-1 rounded border border-gray-300">
                      Recurring Holiday
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setIsViewDialogOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
            </div>
            </DashboardLayout>
  );
};

export default Holidays;