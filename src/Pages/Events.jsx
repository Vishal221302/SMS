// import { useState } from "react";
// import {
//   Plus,
//   Search,
//   Calendar,
//   MoreHorizontal,
//   Edit,
//   Trash2,
//   Eye,
//   Clock,
//   MapPin,
//   Users,
//   Star,
//   CalendarDays,
//   Trophy,
//   BookOpen,
//   Music,
// } from "lucide-react";
// import EventsHeader from "../components/Events/EventsHeader";
// import EventsStats from "../components/Events/EventsStats";
// import EventsFilters from "../components/Events/EventsFilters";
// import EventsGrid from "../components/Events/EventsGrid";
// import AddEventDialog from "../components/Events/AddEventDialog";
// import EditEventDialog from "../components/Events/EditEventDialog";
// import ViewEventDialog from "../components/Events/ViewEventDialog";
// import { DashboardLayout } from "./DashboardLayout";

// const EventsPage = () => {
//   const [events, setEvents] = useState(mockEvents);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterCategory, setFilterCategory] = useState("all");
//   const [filterStatus, setFilterStatus] = useState("all");
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
//   const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
//   const [selectedEvent, setSelectedEvent] = useState(null);
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     date: "",
//     startTime: "",
//     endTime: "",
//     location: "",
//     category: "academic",
//     priority: "medium",
//     maxAttendees: "",
//     organizer: "",
//     isPublic: true,
//     requiresRSVP: false,
//   });

//   const filteredEvents = events.filter((event) => {
//     const matchesSearch =
//       event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       event.organizer.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = filterCategory === "all" || event.category === filterCategory;
//     const matchesStatus = filterStatus === "all" || event.status === filterStatus;
//     return matchesSearch && matchesCategory && matchesStatus;
//   });

//   const handleAddEvent = () => {
//     const newEvent = {
//       id: Date.now().toString(),
//       ...formData,
//       maxAttendees: formData.maxAttendees ? parseInt(formData.maxAttendees) : undefined,
//       currentAttendees: 0,
//       status: new Date(`${formData.date} ${formData.startTime}`) > new Date() ? "upcoming" : "completed",
//     };
//     setEvents([...events, newEvent]);
//     setIsAddDialogOpen(false);
//     resetForm();
//   };

//   const handleEditEvent = () => {
//     if (!selectedEvent) return;
//     const updatedEvents = events.map((event) =>
//       event.id === selectedEvent.id
//         ? {
//             ...event,
//             ...formData,
//             maxAttendees: formData.maxAttendees ? parseInt(formData.maxAttendees) : undefined,
//             status: new Date(`${formData.date} ${formData.startTime}`) > new Date() ? "upcoming" : "completed",
//           }
//         : event
//     );
//     setEvents(updatedEvents);
//     setIsEditDialogOpen(false);
//     resetForm();
//   };

//   const handleDeleteEvent = (id) => {
//     setEvents(events.filter((event) => event.id !== id));
//   };

//   const resetForm = () => {
//     setFormData({
//       title: "",
//       description: "",
//       date: "",
//       startTime: "",
//       endTime: "",
//       location: "",
//       category: "academic",
//       priority: "medium",
//       maxAttendees: "",
//       organizer: "",
//       isPublic: true,
//       requiresRSVP: false,
//     });
//     setSelectedEvent(null);
//   };

//   const openEditDialog = (event) => {
//     setSelectedEvent(event);
//     setFormData({
//       title: event.title,
//       description: event.description,
//       date: event.date,
//       startTime: event.startTime,
//       endTime: event.endTime,
//       location: event.location,
//       category: event.category,
//       priority: event.priority,
//       maxAttendees: event.maxAttendees?.toString() || "",
//       organizer: event.organizer,
//       isPublic: event.isPublic,
//       requiresRSVP: event.requiresRSVP,
//     });
//     setIsEditDialogOpen(true);
//   };

//   const openViewDialog = (event) => {
//     setSelectedEvent(event);
//     setIsViewDialogOpen(true);
//   };

//     return (
//       <DashboardLayout>
//     <div className="space-y-6">
//       <EventsHeader onAddEvent={() => setIsAddDialogOpen(true)} />
      
//       <EventsStats events={events} />
      
//       <EventsFilters
//         searchTerm={searchTerm}
//         onSearchChange={setSearchTerm}
//         filterCategory={filterCategory}
//         onCategoryChange={setFilterCategory}
//         filterStatus={filterStatus}
//         onStatusChange={setFilterStatus}
//       />
      
//       <EventsGrid
//         events={filteredEvents}
//         onView={openViewDialog}
//         onEdit={openEditDialog}
//         onDelete={handleDeleteEvent}
//       />
      
//       <AddEventDialog
//         isOpen={isAddDialogOpen}
//         onClose={() => setIsAddDialogOpen(false)}
//         formData={formData}
//         onFormChange={setFormData}
//         onSubmit={handleAddEvent}
//       />
      
//       <EditEventDialog
//         isOpen={isEditDialogOpen}
//         onClose={() => setIsEditDialogOpen(false)}
//         formData={formData}
//         onFormChange={setFormData}
//         onSubmit={handleEditEvent}
//       />
      
//       <ViewEventDialog
//         isOpen={isViewDialogOpen}
//         onClose={() => setIsViewDialogOpen(false)}
//         event={selectedEvent}
//       />
//             </div>
//             </DashboardLayout>
//   );
// };

// // Mock data
// const mockEvents = [
//   {
//     id: "1",
//     title: "Annual Science Fair",
//     description: "Students showcase their science projects and experiments",
//     date: "2024-04-15",
//     startTime: "09:00",
//     endTime: "15:00",
//     location: "Main Auditorium",
//     category: "academic",
//     status: "upcoming",
//     priority: "high",
//     maxAttendees: 500,
//     currentAttendees: 234,
//     organizer: "Dr. Sarah Johnson",
//     isPublic: true,
//     requiresRSVP: true,
//   },
//   // ... other mock events
// ];

// export default EventsPage;

import { useRef, useState } from "react";
import { FaCalendar, FaClock, FaMapMarkerAlt, FaUsers, FaStar, FaSearch, FaPlus, FaEllipsisH, FaEdit, FaTrash, FaEye } from "react-icons/fa";
import { GiTrophy, GiBookCover, GiMusicalNotes } from "react-icons/gi";
import { BsCalendarEvent, BsPeopleFill } from "react-icons/bs";
import { DashboardLayout } from "./DashboardLayout";



const Button = ({ children, onClick, className = "", variant = "default" }) => {
  const baseClasses = "py-2 px-4 rounded font-medium";
  const variantClasses = {
    default: "bg-blue-500 text-white hover:bg-blue-600",
    outline: "border border-gray-300 hover:bg-gray-50",
    ghost: "hover:bg-gray-100",
  };
  
  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

const Input = ({ value, onChange, placeholder, className = "", type = "text" }) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`border border-gray-300 rounded px-3 py-2 ${className}`}
    />
  );
};

const Label = ({ children, htmlFor }) => {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 mb-1">
      {children}
    </label>
  );
};

const Textarea = ({ value, onChange, placeholder, className = "" }) => {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`border border-gray-300 rounded px-3 py-2 w-full ${className}`}
      rows={3}
    />
  );
};

const Card = ({ children, className = "" }) => {
  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = "" }) => {
  return (
    <div className={`border-b border-gray-200 px-6 py-4 ${className}`}>
      {children}
    </div>
  );
};

const CardTitle = ({ children, className = "" }) => {
  return (
    <h3 className={`text-lg font-semibold ${className}`}>
      {children}
    </h3>
  );
};

const CardDescription = ({ children, className = "" }) => {
  return (
    <p className={`text-gray-600 ${className}`}>
      {children}
    </p>
  );
};

const CardContent = ({ children, className = "" }) => {
  return (
    <div className={`p-6 ${className}`}>
      {children}
    </div>
  );
};

const Badge = ({ children, variant = "default", className = "" }) => {
  const variantClasses = {
    default: "bg-gray-100 text-gray-800",
    outline: "border border-gray-300 bg-white",
    blue: "bg-blue-100 text-blue-800",
    green: "bg-green-100 text-green-800",
    red: "bg-red-100 text-red-800",
    yellow: "bg-yellow-100 text-yellow-800",
    gray: "bg-gray-100 text-gray-800",
  };
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
};

const Dialog = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

const DialogHeader = ({ children }) => {
  return (
    <div className="border-b border-gray-200 px-6 py-4">
      {children}
    </div>
  );
};

const DialogTitle = ({ children }) => {
  return (
    <h3 className="text-lg font-semibold">
      {children}
    </h3>
  );
};

const DialogDescription = ({ children }) => {
  return (
    <p className="text-gray-600 text-sm">
      {children}
    </p>
  );
};

const DialogContent = ({ children }) => {
  return (
    <div className="p-6">
      {children}
    </div>
  );
};

const DialogFooter = ({ children }) => {
  return (
    <div className="border-t border-gray-200 px-6 py-4 flex justify-end space-x-3">
      {children}
    </div>
  );
};

const Select = ({ value, onValueChange, children, placeholder }) => {
  return (
    <select
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      className="border border-gray-300 rounded px-3 py-2 w-full"
    >
      {placeholder && <option value="">{placeholder}</option>}
      {children}
    </select>
  );
};

const SelectTrigger = ({ children }) => {
  return children;
};

const SelectValue = () => {
  return null;
};

const SelectContent = ({ children }) => {
  return children;
};

const SelectItem = ({ value, children }) => {
  return (
    <option value={value}>
      {children}
    </option>
  );
};

const DropdownMenu = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleBlur = (e) => {
    if (!dropdownRef.current.contains(e.relatedTarget)) {
      setIsOpen(false);
    }
  };

  return (
    <div 
      ref={dropdownRef}
      onBlur={handleBlur}
      tabIndex={-1} // Needed for onBlur to work
      className="relative"
    >
      {children(isOpen, setIsOpen)}
    </div>
  );
};

const DropdownMenuTrigger = ({ children,setIsOpen  }) => {
    return (
        <div onClick={() => setIsOpen(prev => !prev)}>
      {children}
        </div>
    );
};

const DropdownMenuContent = ({ children, align = "end",isOpen }) => {
  const alignmentClasses = {
    end: "right-0",
    start: "left-0",
  };
  
    if (!isOpen) return null;
  return (
    <div className={`absolute ${alignmentClasses[align]} mt-2 w-48  rounded-md shadow-lg bg-white ring-1 flex border-red-600  ring-black ring-opacity-5 z-10`}>
      <div className="py-1">
        {children}
      </div>
    </div>
  );
};

const DropdownMenuItem = ({ children, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`block flex w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 ${className}`}
    >
      {children}
    </button>
  );
};

const EventsPage = () => {
  const [events, setEvents] = useState([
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
    {
      id: "3",
      title: "Parent-Teacher Conference",
      description: "Quarterly meeting with parents to discuss student progress",
      date: "2024-03-20",
      startTime: "16:00",
      endTime: "19:00",
      location: "Classrooms",
      category: "meeting",
      status: "completed",
      priority: "medium",
      currentAttendees: 89,
      organizer: "Principal Anderson",
      isPublic: false,
      requiresRSVP: true,
    },
    {
      id: "4",
      title: "Spring Concert",
      description: "Music department presents spring musical performances",
      date: "2024-05-10",
      startTime: "19:00",
      endTime: "21:00",
      location: "Theater Hall",
      category: "cultural",
      status: "upcoming",
      priority: "medium",
      maxAttendees: 200,
      currentAttendees: 67,
      organizer: "Ms. Emily Davis",
      isPublic: true,
      requiresRSVP: true,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    location: "",
    category: "academic",
    priority: "medium",
    maxAttendees: "",
    organizer: "",
    isPublic: true,
    requiresRSVP: false,
  });

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || event.category === filterCategory;
    const matchesStatus = filterStatus === "all" || event.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleAddEvent = () => {
    const newEvent = {
      id: Date.now().toString(),
      ...formData,
      maxAttendees: formData.maxAttendees ? parseInt(formData.maxAttendees) : undefined,
      currentAttendees: 0,
      status: new Date(`${formData.date} ${formData.startTime}`) > new Date() ? "upcoming" : "completed",
    };
    setEvents([...events, newEvent]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditEvent = () => {
    if (!selectedEvent) return;
    const updatedEvents = events.map((event) =>
      event.id === selectedEvent.id
        ? {
            ...event,
            ...formData,
            maxAttendees: formData.maxAttendees ? parseInt(formData.maxAttendees) : undefined,
            status: new Date(`${formData.date} ${formData.startTime}`) > new Date() ? "upcoming" : "completed",
          }
        : event
    );
    setEvents(updatedEvents);
    setIsEditDialogOpen(false);
    resetForm();
  };

  const handleDeleteEvent = (id) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      date: "",
      startTime: "",
      endTime: "",
      location: "",
      category: "academic",
      priority: "medium",
      maxAttendees: "",
      organizer: "",
      isPublic: true,
      requiresRSVP: false,
    });
    setSelectedEvent(null);
  };

  const openEditDialog = (event) => {
    setSelectedEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date,
      startTime: event.startTime,
      endTime: event.endTime,
      location: event.location,
      category: event.category,
      priority: event.priority,
      maxAttendees: event.maxAttendees?.toString() || "",
      organizer: event.organizer,
      isPublic: event.isPublic,
      requiresRSVP: event.requiresRSVP,
    });
    setIsEditDialogOpen(true);
  };

  const openViewDialog = (event) => {
    setSelectedEvent(event);
    setIsViewDialogOpen(true);
  };

  const getStatusBadge = (status) => {
    const variants = {
      upcoming: "blue",
      ongoing: "green",
      completed: "gray",
      cancelled: "red",
    };
    return variants[status] || "default";
  };

  const getPriorityBadge = (priority) => {
    const variants = {
      low: "gray",
      medium: "yellow",
      high: "red",
    };
    return variants[priority] || "default";
  };

  const getCategoryIcon = (category) => {
    const icons = {
      academic: GiBookCover,
      sports: GiTrophy,
      cultural: GiMusicalNotes,
      meeting: FaUsers,
      workshop: FaStar,
      celebration: BsCalendarEvent,
    };
    return icons[category] || FaCalendar;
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

  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Event Management</h1>
            <p className="text-gray-600">Manage school events and activities</p>
          </div>
          <Button onClick={() => setIsAddDialogOpen(true)} className="flex items-center gap-2">
            <FaPlus className="h-4 w-4" />
            Add Event
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Events</CardTitle>
              <FaCalendar className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{events.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
              <FaClock className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{events.filter((e) => e.status === "upcoming").length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <BsCalendarEvent className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {events.filter((e) => new Date(e.date).getMonth() === new Date().getMonth()).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Attendees</CardTitle>
              <BsPeopleFill className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{events.reduce((sum, e) => sum + e.currentAttendees, 0)}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select
            value={filterCategory}
            onValueChange={setFilterCategory}
            placeholder="Filter by category"
          >
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="academic">Academic</SelectItem>
            <SelectItem value="sports">Sports</SelectItem>
            <SelectItem value="cultural">Cultural</SelectItem>
            <SelectItem value="meeting">Meeting</SelectItem>
            <SelectItem value="workshop">Workshop</SelectItem>
            <SelectItem value="celebration">Celebration</SelectItem>
          </Select>
          <Select
            value={filterStatus}
            onValueChange={setFilterStatus}
            placeholder="Filter by status"
          >
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="upcoming">Upcoming</SelectItem>
            <SelectItem value="ongoing">Ongoing</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </Select>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => {
            const CategoryIcon = getCategoryIcon(event.category);
            return (
              <Card key={event.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CategoryIcon className="h-4 w-4 text-gray-600" />
                        <CardTitle className="text-lg">{event.title}</CardTitle>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant={getStatusBadge(event.status)}>{event.status}</Badge>
                        <Badge variant={getPriorityBadge(event.priority)}>{event.priority}</Badge>
                        {event.isPublic && <Badge variant="outline">Public</Badge>}
                        {event.requiresRSVP && <Badge variant="outline">RSVP Required</Badge>}
                      </div>
                    </div>
                            <DropdownMenu>
                                {(isOpen, setIsOpen) => (<>
                      <DropdownMenuTrigger setIsOpen={setIsOpen}>
                        <Button  variant="ghost" size="sm">
                          <FaEllipsisH className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      
                      <DropdownMenuContent align="end" isOpen={isOpen}>
                        <DropdownMenuItem onClick={() => openViewDialog(event)}>
                          <FaEye className="h-4 w-4 mr-2 flex" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openEditDialog(event)}>
                          <FaEdit className="h-4 w-4 mr-2 flex" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDeleteEvent(event.id)} className="text-red-600">
                          <FaTrash className="h-4 w-4 mr-2 flex" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                                  </>  )}
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{event.description}</CardDescription>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <FaCalendar className="h-4 w-4" />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaClock className="h-4 w-4" />
                      <span>
                        {formatTime(event.startTime)} - {formatTime(event.endTime)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaUsers className="h-4 w-4" />
                      <span>
                        {event.currentAttendees}
                        {event.maxAttendees && ` / ${event.maxAttendees}`} attendees
                        {event.maxAttendees && (
                          <span className="ml-1 text-xs">
                            ({getAttendancePercentage(event.currentAttendees, event.maxAttendees)}%)
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaStar className="h-4 w-4" />
                      <span>Organized by {event.organizer}</span>
                    </div>
                  </div>
                  {event.maxAttendees && (
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Attendance</span>
                        <span>{getAttendancePercentage(event.currentAttendees, event.maxAttendees)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${getAttendancePercentage(event.currentAttendees, event.maxAttendees)}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <FaCalendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Add Event Dialog */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Event</DialogTitle>
              <DialogDescription>Create a new event for the school calendar.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Event Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter event title"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter event description"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="endTime">End Time</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Enter event location"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectItem value="academic">Academic</SelectItem>
                    <SelectItem value="sports">Sports</SelectItem>
                    <SelectItem value="cultural">Cultural</SelectItem>
                    <SelectItem value="meeting">Meeting</SelectItem>
                    <SelectItem value="workshop">Workshop</SelectItem>
                    <SelectItem value="celebration">Celebration</SelectItem>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value) => setFormData({ ...formData, priority: value })}
                  >
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="maxAttendees">Max Attendees (Optional)</Label>
                  <Input
                    id="maxAttendees"
                    type="number"
                    value={formData.maxAttendees}
                    onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })}
                    placeholder="Enter max attendees"
                  />
                </div>
                <div>
                  <Label htmlFor="organizer">Organizer</Label>
                  <Input
                    id="organizer"
                    value={formData.organizer}
                    onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                    placeholder="Enter organizer name"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isPublic"
                    checked={formData.isPublic}
                    onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="isPublic">Public event</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="requiresRSVP"
                    checked={formData.requiresRSVP}
                    onChange={(e) => setFormData({ ...formData, requiresRSVP: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="requiresRSVP">Requires RSVP</Label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddEvent}>Add Event</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Event Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Event</DialogTitle>
              <DialogDescription>Update the event information.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-title">Event Title</Label>
                <Input
                  id="edit-title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter event title"
                />
              </div>
              <div>
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter event description"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="edit-date">Date</Label>
                  <Input
                    id="edit-date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-startTime">Start Time</Label>
                  <Input
                    id="edit-startTime"
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-endTime">End Time</Label>
                  <Input
                    id="edit-endTime"
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit-location">Location</Label>
                <Input
                  id="edit-location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Enter event location"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectItem value="academic">Academic</SelectItem>
                    <SelectItem value="sports">Sports</SelectItem>
                    <SelectItem value="cultural">Cultural</SelectItem>
                    <SelectItem value="meeting">Meeting</SelectItem>
                    <SelectItem value="workshop">Workshop</SelectItem>
                    <SelectItem value="celebration">Celebration</SelectItem>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-priority">Priority</Label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value) => setFormData({ ...formData, priority: value })}
                  >
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-maxAttendees">Max Attendees (Optional)</Label>
                  <Input
                    id="edit-maxAttendees"
                    type="number"
                    value={formData.maxAttendees}
                    onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })}
                    placeholder="Enter max attendees"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-organizer">Organizer</Label>
                  <Input
                    id="edit-organizer"
                    value={formData.organizer}
                    onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                    placeholder="Enter organizer name"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="edit-isPublic"
                    checked={formData.isPublic}
                    onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="edit-isPublic">Public event</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="edit-requiresRSVP"
                    checked={formData.requiresRSVP}
                    onChange={(e) => setFormData({ ...formData, requiresRSVP: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="edit-requiresRSVP">Requires RSVP</Label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleEditEvent}>Update Event</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View Event Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedEvent?.title}</DialogTitle>
              <DialogDescription>Event Details</DialogDescription>
            </DialogHeader>
            {selectedEvent && (
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">Description</Label>
                  <p className="text-sm text-gray-600 mt-1">{selectedEvent.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700">Date</Label>
                    <p className="text-sm text-gray-600 mt-1">{formatDate(selectedEvent.date)}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700">Time</Label>
                    <p className="text-sm text-gray-600 mt-1">
                      {formatTime(selectedEvent.startTime)} - {formatTime(selectedEvent.endTime)}
                    </p>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Location</Label>
                  <p className="text-sm text-gray-600 mt-1">{selectedEvent.location}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Organizer</Label>
                  <p className="text-sm text-gray-600 mt-1">{selectedEvent.organizer}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700">Category</Label>
                    <div className="mt-1">
                      <Badge variant="outline">{selectedEvent.category}</Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700">Priority</Label>
                    <div className="mt-1">
                      <Badge variant={getPriorityBadge(selectedEvent.priority)}>
                        {selectedEvent.priority}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700">Status</Label>
                    <div className="mt-1">
                      <Badge variant={getStatusBadge(selectedEvent.status)}>
                        {selectedEvent.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Attendance</Label>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedEvent.currentAttendees}
                    {selectedEvent.maxAttendees && ` / ${selectedEvent.maxAttendees}`} attendees
                  </p>
                  {selectedEvent.maxAttendees && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${getAttendancePercentage(
                              selectedEvent.currentAttendees,
                              selectedEvent.maxAttendees
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  {selectedEvent.isPublic && <Badge variant="outline">Public Event</Badge>}
                  {selectedEvent.requiresRSVP && <Badge variant="outline">RSVP Required</Badge>}
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default EventsPage;