import {
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Calendar,
  Clock,
  MapPin,
  Users,
  Star,
  BookOpen,
  Trophy,
  Music,
  CalendarDays
} from "lucide-react";
import { useState } from "react";

const EventsGrid = ({ events, onView, onEdit, onDelete }) => {

    
  if (events.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
        <p className="text-gray-600">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

const EventCard = ({ event, onView, onEdit, onDelete }) => {
  const CategoryIcon = getCategoryIcon(event.category);
  const statusBadgeClass = getStatusBadge(event.status);
  const priorityBadgeClass = getPriorityBadge(event.priority);
    const attendancePercentage = getAttendancePercentage(event.currentAttendees, event.maxAttendees);
      const [isDropdownOpen, setIsDropdownOpen] = useState(false);
 const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleActionClick = (action) => {
    setIsDropdownOpen(false);
    action(event);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden">
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <CategoryIcon className="h-4 w-4 text-gray-600" />
              <h3 className="text-lg font-medium">{event.title}</h3>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-xs px-2 py-1 rounded-full ${statusBadgeClass}`}>
                {event.status}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${priorityBadgeClass}`}>
                {event.priority}
              </span>
              {event.isPublic && (
                <span className="text-xs px-2 py-1 rounded-full border border-gray-300">
                  Public
                </span>
              )}
              {event.requiresRSVP && (
                <span className="text-xs px-2 py-1 rounded-full border border-gray-300">
                  RSVP Required
                </span>
              )}
            </div>
          </div>
          <div className="relative">
            <button onClick={toggleDropdown} className="p-1 rounded-md hover:bg-gray-100">
              <MoreHorizontal className="h-4 w-4" />
            </button>
             {isDropdownOpen && (
              <div className="absolute right-0 mt-1 w-40 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                <button
                  onClick={() => handleActionClick(onView)}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </button>
                <button
                  onClick={() => handleActionClick(onEdit)}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </button>
                <button
                  onClick={() => handleActionClick((e) => onDelete(e.id))}
                  className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
        <p className="text-gray-600 text-sm mt-3 mb-4">{event.description}</p>
        
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>
              {formatTime(event.startTime)} - {formatTime(event.endTime)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>
              {event.currentAttendees}
              {event.maxAttendees && ` / ${event.maxAttendees}`} attendees
              {event.maxAttendees && (
                <span className="ml-1 text-xs">
                  ({attendancePercentage}%)
                </span>
              )}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4" />
            <span>Organized by {event.organizer}</span>
          </div>
        </div>
        
        {event.maxAttendees && (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>Attendance</span>
              <span>{attendancePercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${attendancePercentage}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper functions
const getStatusBadge = (status) => {
  const variants = {
    upcoming: "bg-blue-100 text-blue-800",
    ongoing: "bg-green-100 text-green-800",
    completed: "bg-gray-100 text-gray-800",
    cancelled: "bg-red-100 text-red-800",
  };
  return variants[status] || "";
};

const getPriorityBadge = (priority) => {
  const variants = {
    low: "bg-gray-100 text-gray-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };
  return variants[priority] || "";
};

const getCategoryIcon = (category) => {
  const icons = {
    academic: BookOpen,
    sports: Trophy,
    cultural: Music,
    meeting: Users,
    workshop: Star,
    celebration: CalendarDays,
  };
  return icons[category] || Calendar;
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const formatTime = (timeString) => {
  return new Date(`2000-01-01 ${timeString}`).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

const getAttendancePercentage = (current, max) => {
  if (!max) return 0;
  return Math.round((current / max) * 100);
};

export default EventsGrid;