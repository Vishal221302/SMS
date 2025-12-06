import { Calendar, Clock, CalendarDays, Users } from "lucide-react";

const EventsStats = ({ events }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <StatCard
        icon={<Calendar className="h-4 w-4 text-gray-500" />}
        title="Total Events"
        value={events.length}
      />
      <StatCard
        icon={<Clock className="h-4 w-4 text-gray-500" />}
        title="Upcoming"
        value={events.filter((e) => e.status === "upcoming").length}
      />
      <StatCard
        icon={<CalendarDays className="h-4 w-4 text-gray-500" />}
        title="This Month"
        value={events.filter((e) => new Date(e.date).getMonth() === new Date().getMonth()).length}
      />
      <StatCard
        icon={<Users className="h-4 w-4 text-gray-500" />}
        title="Total Attendees"
        value={events.reduce((sum, e) => sum + e.currentAttendees, 0)}
      />
    </div>
  );
};

const StatCard = ({ icon, title, value }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        {icon}
      </div>
      <div className="text-2xl font-bold mt-2">{value}</div>
    </div>
  );
};

export default EventsStats;