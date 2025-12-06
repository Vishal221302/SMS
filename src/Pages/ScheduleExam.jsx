"use client"

import { useState } from "react";
import { FaBookOpen, FaUsers, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaPlus, FaSearch, FaEdit, FaTrash, FaEye } from "react-icons/fa";

import { DashboardLayout } from "./DashboardLayout";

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

const Dialog = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

const DialogContent = ({ children, className = "" }) => {
  return <div className={`p-6 ${className}`}>{children}</div>;
};

const DialogHeader = ({ children }) => {
  return <div className="mb-4">{children}</div>;
};

const DialogTitle = ({ children }) => {
  return <h2 className="text-lg font-semibold">{children}</h2>;
};

const DialogDescription = ({ children }) => {
  return <p className="text-sm text-gray-500">{children}</p>;
};

const DialogFooter = ({ children }) => {
  return <div className="mt-6 flex justify-end space-x-2">{children}</div>;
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

const Table = ({ children }) => {
  return <table className="w-full border-collapse">{children}</table>;
};

const TableHeader = ({ children }) => {
  return <thead>{children}</thead>;
};

const TableBody = ({ children }) => {
  return <tbody>{children}</tbody>;
};

const TableRow = ({ children }) => {
  return <tr className="border-b border-gray-200">{children}</tr>;
};

const TableHead = ({ children }) => {
  return <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">{children}</th>;
};

const TableCell = ({ children, className = "" }) => {
  return <td className={`px-4 py-3 text-sm ${className}`}>{children}</td>;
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
    <p className={`text-sm text-gray-500 ${className}`}>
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

const Textarea = ({ className = "", ...props }) => {
  return (
    <textarea
      className={`flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
};

const mockExams = [
  {
    id: "1",
    subject: "Mathematics",
    class: "Grade 10",
    date: "2024-01-15",
    time: "09:00",
    duration: 180,
    room: "Room 101",
    examiner: "Dr. Smith",
    totalMarks: 100,
    instructions: "Calculators allowed. Show all working.",
    status: "scheduled",
    studentsCount: 35,
  },
  {
    id: "2",
    subject: "English Literature",
    class: "Grade 11",
    date: "2024-01-16",
    time: "10:00",
    duration: 120,
    room: "Room 205",
    examiner: "Ms. Johnson",
    totalMarks: 80,
    instructions: "Reference books not allowed.",
    status: "scheduled",
    studentsCount: 28,
  },
  {
    id: "3",
    subject: "Physics",
    class: "Grade 12",
    date: "2024-01-14",
    time: "14:00",
    duration: 150,
    room: "Lab 1",
    examiner: "Prof. Wilson",
    totalMarks: 90,
    instructions: "Formula sheet provided.",
    status: "completed",
    studentsCount: 42,
  },
];

const classes = [
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
];
const subjects = [
  "Mathematics",
  "English",
  "Science",
  "History",
  "Geography",
  "Physics",
  "Chemistry",
  "Biology",
  "Literature",
  "Computer Science",
];
const rooms = ["Room 101", "Room 102", "Room 201", "Room 202", "Lab 1", "Lab 2", "Auditorium", "Library"];
const examiners = ["Dr. Smith", "Ms. Johnson", "Prof. Wilson", "Dr. Brown", "Ms. Davis", "Mr. Taylor"];

export default function ExamSchedule() {
  const [exams, setExams] = useState(mockExams);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterClass, setFilterClass] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);
  const [formData, setFormData] = useState({
    subject: "",
    class: "",
    date: "",
    time: "",
    duration: "",
    room: "",
    examiner: "",
    totalMarks: "",
    instructions: "",
  });

  const filteredExams = exams.filter((exam) => {
    const matchesSearch =
      exam.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.examiner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = filterClass === "all" || exam.class === filterClass;
    const matchesStatus = filterStatus === "all" || exam.status === filterStatus;
    return matchesSearch && matchesClass && matchesStatus;
  });

  const handleAddExam = () => {
    const newExam = {
      id: Date.now().toString(),
      subject: formData.subject,
      class: formData.class,
      date: formData.date,
      time: formData.time,
      duration: Number.parseInt(formData.duration),
      room: formData.room,
      examiner: formData.examiner,
      totalMarks: Number.parseInt(formData.totalMarks),
      instructions: formData.instructions,
      status: "scheduled",
      studentsCount: Math.floor(Math.random() * 40) + 20,
    };
    setExams([...exams, newExam]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditExam = () => {
    if (!selectedExam) return;
    const updatedExams = exams.map((exam) =>
      exam.id === selectedExam.id
        ? {
            ...exam,
            subject: formData.subject,
            class: formData.class,
            date: formData.date,
            time: formData.time,
            duration: Number.parseInt(formData.duration),
            room: formData.room,
            examiner: formData.examiner,
            totalMarks: Number.parseInt(formData.totalMarks),
            instructions: formData.instructions,
          }
        : exam,
    );
    setExams(updatedExams);
    setIsEditDialogOpen(false);
    resetForm();
  };

  const handleDeleteExam = (examId) => {
    setExams(exams.filter((exam) => exam.id !== examId));
  };

  const resetForm = () => {
    setFormData({
      subject: "",
      class: "",
      date: "",
      time: "",
      duration: "",
      room: "",
      examiner: "",
      totalMarks: "",
      instructions: "",
    });
    setSelectedExam(null);
  };

  const openEditDialog = (exam) => {
    setSelectedExam(exam);
    setFormData({
      subject: exam.subject,
      class: exam.class,
      date: exam.date,
      time: exam.time,
      duration: exam.duration.toString(),
      room: exam.room,
      examiner: exam.examiner,
      totalMarks: exam.totalMarks.toString(),
      instructions: exam.instructions,
    });
    setIsEditDialogOpen(true);
  };

  const openViewDialog = (exam) => {
    setSelectedExam(exam);
    setIsViewDialogOpen(true);
  };

  const getStatusBadge = (status) => {
    const variants = {
      scheduled: "bg-blue-100 text-blue-800",
      ongoing: "bg-yellow-100 text-yellow-800",
      completed: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    };
    return variants[status] || variants.scheduled;
  };

  const stats = {
    totalExams: exams.length,
    scheduledExams: exams.filter((e) => e.status === "scheduled").length,
    completedExams: exams.filter((e) => e.status === "completed").length,
    totalStudents: exams.reduce((sum, exam) => sum + exam.studentsCount, 0),
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Exam Schedule</h1>
            <p className="text-gray-600">Manage and schedule exams for all classes</p>
          </div>
          <Button onClick={() => setIsAddDialogOpen(true)} className="flex items-center gap-2">
            <FaPlus className="w-4 h-4" />
            Schedule Exam
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Exams</CardTitle>
              <FaBookOpen className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalExams}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
              <FaCalendarAlt className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.scheduledExams}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <FaClock className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.completedExams}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <FaUsers className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalStudents}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search exams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterClass} onValueChange={setFilterClass}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Classes</SelectItem>
              {classes.map((cls) => (
                <SelectItem key={cls} value={cls}>
                  {cls}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="ongoing">Ongoing</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Exams Table */}
        <Card>
          <CardHeader>
            <CardTitle>Scheduled Exams</CardTitle>
            <CardDescription>
              Showing {filteredExams.length} of {exams.length} exams
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Examiner</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredExams.map((exam) => (
                  <TableRow key={exam.id}>
                    <TableCell className="font-medium">{exam.subject}</TableCell>
                    <TableCell>{exam.class}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="flex items-center gap-1">
                          <FaCalendarAlt className="w-3 h-3" />
                          {new Date(exam.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1 text-sm text-gray-500">
                          <FaClock className="w-3 h-3" />
                          {exam.time}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{exam.duration} min</TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt className="w-3 h-3" />
                        {exam.room}
                      </span>
                    </TableCell>
                    <TableCell>{exam.examiner}</TableCell>
                    <TableCell>{exam.studentsCount}</TableCell>
                    <TableCell>
                      <Badge className={getStatusBadge(exam.status)}>{exam.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" onClick={() => openViewDialog(exam)}>
                          <FaEye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => openEditDialog(exam)}>
                          <FaEdit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteExam(exam.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <FaTrash className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Add/Edit Exam Dialog */}
        <Dialog
          open={isAddDialogOpen || isEditDialogOpen}
          onOpenChange={(open) => {
            if (!open) {
              setIsAddDialogOpen(false);
              setIsEditDialogOpen(false);
              resetForm();
            }
          }}
        >
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{isEditDialogOpen ? "Edit Exam" : "Schedule New Exam"}</DialogTitle>
              <DialogDescription>
                {isEditDialogOpen ? "Update exam details" : "Fill in the exam details to schedule a new exam"}
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Select
                  value={formData.subject}
                  onValueChange={(value) => setFormData({ ...formData, subject: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="class">Class</Label>
                <Select value={formData.class} onValueChange={(value) => setFormData({ ...formData, class: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls} value={cls}>
                        {cls}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  placeholder="180"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="room">Room</Label>
                <Select value={formData.room} onValueChange={(value) => setFormData({ ...formData, room: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select room" />
                  </SelectTrigger>
                  <SelectContent>
                    {rooms.map((room) => (
                      <SelectItem key={room} value={room}>
                        {room}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="examiner">Examiner</Label>
                <Select
                  value={formData.examiner}
                  onValueChange={(value) => setFormData({ ...formData, examiner: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select examiner" />
                  </SelectTrigger>
                  <SelectContent>
                    {examiners.map((examiner) => (
                      <SelectItem key={examiner} value={examiner}>
                        {examiner}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalMarks">Total Marks</Label>
                <Input
                  id="totalMarks"
                  type="number"
                  placeholder="100"
                  value={formData.totalMarks}
                  onChange={(e) => setFormData({ ...formData, totalMarks: e.target.value })}
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="instructions">Instructions</Label>
                <Textarea
                  id="instructions"
                  placeholder="Enter exam instructions..."
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsAddDialogOpen(false);
                  setIsEditDialogOpen(false);
                  resetForm();
                }}
              >
                Cancel
              </Button>
              <Button onClick={isEditDialogOpen ? handleEditExam : handleAddExam}>
                {isEditDialogOpen ? "Update Exam" : "Schedule Exam"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View Exam Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Exam Details</DialogTitle>
            </DialogHeader>
            {selectedExam && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Subject</Label>
                    <p className="text-lg font-semibold">{selectedExam.subject}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Class</Label>
                    <p className="text-lg font-semibold">{selectedExam.class}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Date</Label>
                    <p className="flex items-center gap-2">
                      <FaCalendarAlt className="w-4 h-4" />
                      {new Date(selectedExam.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Time</Label>
                    <p className="flex items-center gap-2">
                      <FaClock className="w-4 h-4" />
                      {selectedExam.time}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Duration</Label>
                    <p>{selectedExam.duration} minutes</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Room</Label>
                    <p className="flex items-center gap-2">
                      <FaMapMarkerAlt className="w-4 h-4" />
                      {selectedExam.room}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Examiner</Label>
                    <p>{selectedExam.examiner}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Total Marks</Label>
                    <p>{selectedExam.totalMarks}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Students</Label>
                    <p>{selectedExam.studentsCount}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Status</Label>
                    <Badge className={getStatusBadge(selectedExam.status)}>{selectedExam.status}</Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Instructions</Label>
                  <p className="mt-1 p-3 bg-gray-50 rounded-md">{selectedExam.instructions}</p>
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
}