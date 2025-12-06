import { Plus } from "lucide-react";

const EventsHeader = ({ onAddEvent }) => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Event Management</h1>
        <p className="text-gray-600">Manage school events and activities</p>
      </div>
      <button
        onClick={onAddEvent}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
      >
        <Plus className="h-4 w-4" />
        Add Event
      </button>
    </div>
  );
};

export default EventsHeader;