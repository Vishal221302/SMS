import { useState } from "react";
import { 
  FiChevronLeft, 
  FiChevronRight, 
  FiCalendar, 
  FiDownload, 
  FiShare2, 
  FiClock, 
  FiMapPin
} from "react-icons/fi";
import { DashboardLayout } from "./DashboardLayout";
  export const isToday = (date) => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

// Mock data combining holidays and events
const mockCalendarEvents = [
  {
    id: "1",
    name: "New Year's Day",
    description: "Celebration of the new year",
    startDate: "2024-01-01",
    endDate: "2024-01-01",
    category: "national",
    status: "completed",
    isRecurring: true,
    type: "holiday"
  },
  {
    id: "2",
    title: "Basketball Championship",
    description: "Inter-school basketball tournament finals",
    startDate: "2025-08-28",
    endDate: "2025-08-28",
    startTime: "14:00",
    endTime: "17:00",
    location: "Sports Complex",
    category: "sports",
    status: "upcoming",
    priority: "high",
    maxAttendees: 300,
    currentAttendees: 156,
    organizer: "Coach Mike Wilson",
    isPublic: true,
    requiresRSVP: false,
    type: "event"
  },
  {
    id: "3",
    name: "Spring Break",
    description: "Week-long spring vacation",
    startDate: "2024-03-25",
    endDate: "2024-03-29",
    category: "school",
    status: "upcoming",
    location: "All Campuses",
    type: "holiday"
  },
  {
    id: "4",
    title: "Annual Science Fair",
    description: "Students showcase their science projects",
    startDate: "2024-04-15",
    endDate: "2024-04-17",
    startTime: "09:00",
    endTime: "15:00",
    location: "Main Auditorium",
    category: "academic",
    status: "upcoming",
    priority: "high",
    organizer: "Dr. Sarah Johnson",
    currentAttendees: 234,
    maxAttendees: 500,
    isPublic: true,
    requiresRSVP: true,
    type: "event"
  },
  {
    id: "5",
    title: "Parent-Teacher Conference",
    description: "Quarterly meeting with parents",
    startDate: "2024-03-20",
    endDate: "2024-03-20",
    startTime: "16:00",
    endTime: "19:00",
    location: "Classrooms",
    category: "meeting",
    status: "completed",
    priority: "medium",
    organizer: "Principal Anderson",
    currentAttendees: 89,
    isPublic: false,
    requiresRSVP: true,
    type: "event"
  },
  {
    id: "6",
    name: "Independence Day",
    description: "National independence celebration",
    startDate: "2025-08-15",
    endDate: "2025-08-15",
    category: "national",
    status: "upcoming",
    type: "holiday"
  },
  {
    id: "7",
    title: "Summer Music Festival",
    description: "Annual music festival with performances from students",
    startDate: "2024-08-25",
    endDate: "2024-08-30",
    startTime: "10:00",
    endTime: "20:00",
    location: "School Grounds",
    category: "cultural",
    status: "upcoming",
    priority: "medium",
    organizer: "Ms. Emily Davis",
    currentAttendees: 120,
    maxAttendees: 500,
    isPublic: true,
    requiresRSVP: false,
    type: "event"
  },
  {
    id: "8",
    name: "Winter Break",
    description: "Winter vacation for students and staff",
    startDate: "2024-12-20",
    endDate: "2024-12-31",
    category: "school",
    status: "upcoming",
    type: "holiday"
  }
];

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState("month");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const filteredEvents = mockCalendarEvents.filter((event) => {
    const matchesType = filterType === "all" || event.type === filterType;
    const matchesCategory = filterCategory === "all" || event.category === filterCategory;
    return matchesType && matchesCategory;
  });

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  // const getEventsForDate = (date) => {
  //   const dateString = date.toISOString().split("T")[0];
  //   return filteredEvents.filter((event) => event.date === dateString);
  // };


   const getEventsForDate = (date) => {
    const dateString = date.toISOString().split("T")[0];
    return filteredEvents.filter((event) => {
      const eventStartDate = new Date(event.startDate).toISOString().split("T")[0];
      const eventEndDate = new Date(event.endDate).toISOString().split("T")[0];
      
      // Check if the date is within the event's date range
      return dateString >= eventStartDate && dateString <= eventEndDate;
    });
  };



  const getDayClasses = (day) => {
    if (!day) return "";
    let classes =
      "min-h-32 p-2 border-r border-b  last:border-r-0 hover:bg-gray-50 transition-colors";
    if (isToday(day)) {
      classes += " bg-blue-50 border-blue-200";
    } else {
      classes += " bg-white";
    }
    const dayEvents = getEventsForDate(day);
    if (dayEvents.length > 0) {
      const hasHoliday = dayEvents.some((event) => event.type === "holiday");
      if (hasHoliday) {
        classes += " bg-red-50";
      }
    }
    return classes;
  };

  const getDayNumberClasses = (day) => {
    if (!day) return "";
    let classes = "text-sm font-medium mb-1";
    if (isToday(day)) {
      classes += " text-blue-600 bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center";
    } else {
      classes += " text-gray-900";
    }
    return classes;
  };

  const navigateMonth = (direction) => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const openEventDialog = (event) => {
    setSelectedEvent(event);
    setIsEventDialogOpen(true);
  };

  const getEventBadgeColor = (event) => {
    if (event.type === "holiday") {
      const colors = {
        national: "bg-red-100 text-red-800",
        school: "bg-blue-100 text-blue-800",
        religious: "bg-purple-100 text-purple-800",
        cultural: "bg-orange-100 text-orange-800",
      };
      return colors[event.category] || "bg-gray-100 text-gray-800";
    } else {
      const colors = {
        academic: "bg-green-100 text-green-800",
        sports: "bg-yellow-100 text-yellow-800",
        cultural: "bg-pink-100 text-pink-800",
        meeting: "bg-indigo-100 text-indigo-800",
        workshop: "bg-teal-100 text-teal-800",
        celebration: "bg-rose-100 text-rose-800",
      };
      return colors[event.category] || "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return "";
    return new Date(`2000-01-01 ${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const exportCalendar = () => {
    alert("Calendar exported successfully!");
  };

  const shareCalendar = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Calendar link copied to clipboard!");
  };

  const getUpcomingEvents = () => {
    const today = new Date();
    return filteredEvents
      .filter((event) => new Date(event.date) >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 5);
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    return (
      <DashboardLayout>
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">School Calendar</h1>
          <p className="text-gray-600">View holidays, events, and important dates</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={exportCalendar}
            className="flex items-center gap-2 px-3 py-2 border rounded-md text-sm font-medium"
          >
            <FiDownload className="h-4 w-4" />
            Export
          </button>
          <button 
            onClick={shareCalendar}
            className="flex items-center gap-2 px-3 py-2 border rounded-md text-sm font-medium"
          >
            <FiShare2 className="h-4 w-4" />
            Share
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigateMonth("prev")}
              className="p-2 border rounded-md text-sm"
            >
              <FiChevronLeft className="h-4 w-4" />
            </button>
            <h2 className="text-lg font-semibold min-w-48 text-center">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <button 
              onClick={() => navigateMonth("next")}
              className="p-2 border rounded-md text-sm"
            >
              <FiChevronRight className="h-4 w-4" />
            </button>
          </div>
          <button 
            onClick={() => setCurrentDate(new Date())}
            className="px-3 py-2 border rounded-md text-sm"
          >
            Today
          </button>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value)}
            className="w-32 px-3 py-2 border rounded-md text-sm"
          >
            <option value="month">Month</option>
            <option value="week">Week</option>
            <option value="agenda">Agenda</option>
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-32 px-3 py-2 border rounded-md text-sm"
          >
            <option value="all">All Types</option>
            <option value="holiday">Holidays</option>
            <option value="event">Events</option>
          </select>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-40 px-3 py-2 border rounded-md text-sm"
          >
            <option value="all">All Categories</option>
            <option value="national">National</option>
            <option value="school">School</option>
            <option value="academic">Academic</option>
            <option value="sports">Sports</option>
            <option value="cultural">Cultural</option>
            <option value="meeting">Meeting</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar View */}
        <div className="lg:col-span-3">
          {viewMode === "month" && (
            <div className="bg-white rounded-lg shadow">
              {/* Calendar Header */}
              <div className="grid grid-cols-7 border-b">
                {dayNames.map((day) => (
                  <div
                    key={day}
                    className="p-3 text-center text-sm font-medium text-gray-500 border-r last:border-r-0"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7">
                {getDaysInMonth(currentDate).map((day, index) => (
                  <div
                    key={index}
                    className={getDayClasses(day)}
                    // className="min-h-32 p-2 border-r border-b last:border-r-0 bg-white hover:bg-gray-50"
                  >
                    {day && (
                      <>
                        <div
                          // className="text-sm font-medium text-gray-900 mb-1"
                          className={getDayNumberClasses(day)}
                        >{day.getDate()}</div>
                        <div className="space-y-1">
                          {getEventsForDate(day).map((event) => (
                            <button
                              key={event.id}
                              onClick={() => openEventDialog(event)}
                              className="w-full text-left"
                            >
                              <div className={`text-xs px-2 py-1 rounded truncate ${getEventBadgeColor(event)}`}>
                                {event.name || event.title}
                              </div>
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {viewMode === "agenda" && (
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900">Upcoming Events</h3>
                <p className="text-gray-600">Next events and holidays</p>
              </div>
              <div className="p-6 pt-0">
                <div className="space-y-4">
                  {getUpcomingEvents().map((event) => (
                    <div
                      key={event.id}
                      className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => openEventDialog(event)}
                    >
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FiCalendar className="h-6 w-6 text-blue-600" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-sm font-medium text-gray-900 truncate">{event.title}</h3>
                          <span className={`text-xs px-2 py-1 rounded ${getEventBadgeColor(event)}`}>
                            {event.type}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <FiCalendar className="h-3 w-3" />
                            {formatDate(event.date)}
                          </div>
                          {event.startTime && (
                            <div className="flex items-center gap-1">
                              <FiClock className="h-3 w-3" />
                              {formatTime(event.startTime)}
                            </div>
                          )}
                          {event.location && (
                            <div className="flex items-center gap-1">
                              <FiMapPin className="h-3 w-3" />
                              {event.location}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Events</span>
                <span className="font-medium">{filteredEvents.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">This Month</span>
                <span className="font-medium">
                  {
                    filteredEvents.filter(
                      (e) =>
                        new Date(e.date).getMonth() === currentDate.getMonth() &&
                        new Date(e.date).getFullYear() === currentDate.getFullYear(),
                    ).length
                  }
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Holidays</span>
                <span className="font-medium">{filteredEvents.filter((e) => e.type === "holiday").length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Events</span>
                <span className="font-medium">{filteredEvents.filter((e) => e.type === "event").length}</span>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Legend</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-100 rounded"></div>
                <span className="text-sm">National Holidays</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-100 rounded"></div>
                <span className="text-sm">School Holidays</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-100 rounded"></div>
                <span className="text-sm">Academic Events</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-100 rounded"></div>
                <span className="text-sm">Sports Events</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-pink-100 rounded"></div>
                <span className="text-sm">Cultural Events</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-indigo-100 rounded"></div>
                <span className="text-sm">Meetings</span>
              </div>
            </div>
          </div>

          {/* Next Event */}
          {getUpcomingEvents().length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Next Event</h3>
              <div className="space-y-2">
                {(() => {
                  const nextEvent = getUpcomingEvents()[0];
                  return (
                    <>
                      <h3 className="font-medium">{nextEvent.title}</h3>
                      <p className="text-sm text-gray-600">{nextEvent.description}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <FiCalendar className="h-3 w-3" />
                        {formatDate(nextEvent.date)}
                      </div>
                      {nextEvent.startTime && (
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <FiClock className="h-3 w-3" />
                          {formatTime(nextEvent.startTime)}
                        </div>
                      )}
                      <button
                        onClick={() => openEventDialog(nextEvent)}
                        className="w-full px-3 py-2 mt-2 border rounded-md text-sm"
                      >
                        View Details
                      </button>
                    </>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Event Details Dialog */}
      {isEventDialogOpen && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-gray-900">{selectedEvent?.title}</h3>
              <p className="text-gray-600">
                {selectedEvent?.type === "holiday" ? "Holiday Details" : "Event Details"}
              </p>
            </div>
            {selectedEvent && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <p className="text-sm text-gray-600 mt-1">{selectedEvent.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Start Date</label>
                    <p className="text-sm text-gray-600 mt-1">{formatDate(selectedEvent.startDate)}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">End Date</label>
                    <p className="text-sm text-gray-600 mt-1">{formatDate(selectedEvent.endDate)}</p>
                  </div>
                  {selectedEvent.startTime && (
                    <div>
                      <label className="text-sm font-medium text-gray-700">Time</label>
                      <p className="text-sm text-gray-600 mt-1">
                        {formatTime(selectedEvent.startTime)}
                        {selectedEvent.endTime && ` - ${formatTime(selectedEvent.endTime)}`}
                      </p>
                    </div>
                  )}
                </div>

                {selectedEvent.location && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">Location</label>
                    <p className="text-sm text-gray-600 mt-1">{selectedEvent.location}</p>
                  </div>
                )}

                {selectedEvent.organizer && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">Organizer</label>
                    <p className="text-sm text-gray-600 mt-1">{selectedEvent.organizer}</p>
                  </div>
                )}

                <div className="flex items-center gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Type</label>
                    <div className="mt-1">
                      <span className={`text-xs px-2 py-1 rounded ${getEventBadgeColor(selectedEvent)}`}>
                        {selectedEvent.type}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Category</label>
                    <div className="mt-1">
                      <span className="text-xs px-2 py-1 rounded border">
                        {selectedEvent.category}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedEvent.attendees !== undefined && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">Attendance</label>
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedEvent.attendees}
                      {selectedEvent.maxAttendees && ` / ${selectedEvent.maxAttendees}`} attendees
                    </p>
                    {selectedEvent.maxAttendees && (
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{
                              width: `${Math.round((selectedEvent.attendees / selectedEvent.maxAttendees) * 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <button
                  onClick={() => setIsEventDialogOpen(false)}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-md mt-4"
                >
                  Close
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

export default Calendar;