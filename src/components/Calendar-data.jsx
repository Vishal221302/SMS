// Sample holiday and event data (simulates a database/state)
let holidaysData = [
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
];

let eventsData = [
  {
    id: "1",
    title: "Annual Science Fair",
    description: "Students showcase their science projects and experiments",
    date: "2024-04-15",
    startTime: "09:00",
    endTime: "15:00",
    location: "Main Auditorium",
    category: "academic",
    status: "upcoming",
    priority: "high",
    maxAttendees: 500,
    currentAttendees: 234,
    organizer: "Dr. Sarah Johnson",
    isPublic: true,
    requiresRSVP: true,
  },
  {
    id: "2",
    title: "Basketball Championship",
    description: "Inter-school basketball tournament finals",
    date: "2024-03-28",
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
  },
];

// Holiday functions
export const getHolidays = () => holidaysData;

export const getEvents = () => eventsData;

export const addHoliday = (holiday) => {
  holidaysData = [...holidaysData, holiday];
};

export const updateHoliday = (id, updatedHoliday) => {
  holidaysData = holidaysData.map((h) =>
    h.id === id ? { ...h, ...updatedHoliday } : h
  );
};

export const deleteHoliday = (id) => {
  holidaysData = holidaysData.filter((h) => h.id !== id);
};

export const addEvent = (event) => {
  eventsData = [...eventsData, event];
};

export const updateEvent = (id, updatedEvent) => {
  eventsData = eventsData.map((e) =>
    e.id === id ? { ...e, ...updatedEvent } : e
  );
};

export const deleteEvent = (id) => {
  eventsData = eventsData.filter((e) => e.id !== id);
};

// Convert holidays and events to calendar format
export const getCalendarEvents = () => {
  const calendarHolidays = holidaysData.map((holiday) => ({
    id: holiday.id,
    title: holiday.name,
    description: holiday.description,
    date: holiday.startDate,
    endDate: holiday.endDate !== holiday.startDate ? holiday.endDate : undefined,
    location: holiday.location,
    type: "holiday",
    category: holiday.type,
    status: holiday.status,
  }));

  const calendarEvents = eventsData.map((event) => ({
    id: event.id,
    title: event.title,
    description: event.description,
    date: event.date,
    startTime: event.startTime,
    endTime: event.endTime,
    location: event.location,
    type: "event",
    category: event.category,
    status: event.status,
    priority: event.priority,
    organizer: event.organizer,
    attendees: event.currentAttendees,
    maxAttendees: event.maxAttendees,
  }));

  return [...calendarHolidays, ...calendarEvents];
};

// Helper functions for calendar date handling
export const isDateInEventRange = (date, event) => {
  const eventStartDate = new Date(event.date);
  const eventEndDate = event.endDate ? new Date(event.endDate) : eventStartDate;

  // Normalize dates to compare only year, month, day (ignore time)
  const checkDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const startDate = new Date(eventStartDate.getFullYear(), eventStartDate.getMonth(), eventStartDate.getDate());
  const endDate = new Date(eventEndDate.getFullYear(), eventEndDate.getMonth(), eventEndDate.getDate());

  return checkDate >= startDate && checkDate <= endDate;
};

export const isToday = (date) => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};
