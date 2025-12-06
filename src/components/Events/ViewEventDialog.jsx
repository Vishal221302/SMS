const ViewEventDialog = ({ isOpen, onClose, event }) => {
  if (!isOpen || !event) return null;

  const statusBadgeClass = getStatusBadge(event.status);
  const priorityBadgeClass = getPriorityBadge(event.priority);
  const attendancePercentage = getAttendancePercentage(event.currentAttendees, event.maxAttendees);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">{event.title}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              &times;
            </button>
          </div>
          <p className="text-gray-600 mb-6">Event Details</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <p className="text-sm text-gray-600">{event.description}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <p className="text-sm text-gray-600">{formatDate(event.date)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <p className="text-sm text-gray-600">
                  {formatTime(event.startTime)} - {formatTime(event.endTime)}
                </p>
              </div>
            </div>
            
            {/* Other event details */}
            {/* ... */}
            
            <div className="flex gap-2">
              {event.isPublic && (
                <span className="text-xs px-2 py-1 rounded-full border border-gray-300">
                  Public Event
                </span>
              )}
              {event.requiresRSVP && (
                <span className="text-xs px-2 py-1 rounded-full border border-gray-300">
                  RSVP Required
                </span>
              )}
            </div>
          </div>
          
          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reuse helper functions from EventsGrid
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

export default ViewEventDialog;