"use client"

import { useState } from "react";
import { FaBookOpen, FaUsers, FaCheckCircle, FaSearch, FaSave, FaEdit, FaChartLine, FaAward } from "react-icons/fa";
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

const DialogContent = ({ children }) => {
  return <div className="p-6">{children}</div>;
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

const Progress = ({ value, className = "" }) => {
  return (
    <div className={`w-full bg-gray-200 rounded-full h-2.5 ${className}`}>
      <div
        className="bg-blue-600 h-2.5 rounded-full"
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );
};

const mockExams = [
  {
    id: "1",
    subject: "Mathematics",
    class: "Grade 10",
    date: "2024-01-15",
    totalMarks: 100,
    examiner: "Dr. Smith",
    status: "completed",
    studentsCount: 35,
  },
  {
    id: "2",
    subject: "English Literature",
    class: "Grade 11",
    date: "2024-01-16",
    totalMarks: 80,
    examiner: "Ms. Johnson",
    status: "completed",
    studentsCount: 28,
  },
  {
    id: "3",
    subject: "Physics",
    class: "Grade 12",
    date: "2024-01-14",
    totalMarks: 90,
    examiner: "Prof. Wilson",
    status: "ongoing",
    studentsCount: 42,
  },
];

const mockStudents = [
  {
    id: "1",
    name: "John Smith",
    rollNumber: "2024001",
    class: "Grade 10",
    marks: 85,
    grade: "A",
    remarks: "Excellent work",
    status: "entered",
  },
  {
    id: "2",
    name: "Emma Johnson",
    rollNumber: "2024002",
    class: "Grade 10",
    marks: 92,
    grade: "A+",
    remarks: "Outstanding performance",
    status: "verified",
  },
  {
    id: "3",
    name: "Michael Brown",
    rollNumber: "2024003",
    class: "Grade 10",
    status: "pending",
  },
  {
    id: "4",
    name: "Sarah Davis",
    rollNumber: "2024004",
    class: "Grade 10",
    marks: 78,
    grade: "B+",
    status: "entered",
  },
  {
    id: "5",
    name: "David Wilson",
    rollNumber: "2024005",
    class: "Grade 10",
    status: "pending",
  },
];

export default function MarksEntry() {
  const [selectedExam, setSelectedExam] = useState(null);
  const [students, setStudents] = useState(mockStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [editMarks, setEditMarks] = useState("");
  const [editRemarks, setEditRemarks] = useState("");

  const calculateGrade = (marks, totalMarks) => {
    const percentage = (marks / totalMarks) * 100;
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B+";
    if (percentage >= 60) return "B";
    if (percentage >= 50) return "C+";
    if (percentage >= 40) return "C";
    return "F";
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || student.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleMarksChange = (studentId, marks) => {
    const marksValue = Number.parseInt(marks) || 0;
    const grade = selectedExam ? calculateGrade(marksValue, selectedExam.totalMarks) : "";

    setStudents(
      students.map((student) =>
        student.id === studentId
          ? {
              ...student,
              marks: marksValue,
              grade,
              status: marksValue > 0 ? "entered" : "pending",
            }
          : student,
      ),
    );
  };

  const handleRemarksChange = (studentId, remarks) => {
    setStudents(students.map((student) => (student.id === studentId ? { ...student, remarks } : student)));
  };

  const handleBulkSave = () => {
    setStudents(
      students.map((student) => (student.marks !== undefined ? { ...student, status: "verified" } : student)),
    );
  };

  const openEditDialog = (student) => {
    setSelectedStudent(student);
    setEditMarks(student.marks?.toString() || "");
    setEditRemarks(student.remarks || "");
    setIsEditDialogOpen(true);
  };

  const handleEditSave = () => {
    if (!selectedStudent || !selectedExam) return;

    const marksValue = Number.parseInt(editMarks) || 0;
    const grade = calculateGrade(marksValue, selectedExam.totalMarks);

    setStudents(
      students.map((student) =>
        student.id === selectedStudent.id
          ? {
              ...student,
              marks: marksValue,
              grade,
              remarks: editRemarks,
              status: "entered",
            }
          : student,
      ),
    );
    setIsEditDialogOpen(false);
  };

  const getStatusBadge = (status) => {
    const variants = {
      pending: "bg-yellow-100 text-yellow-800",
      entered: "bg-blue-100 text-blue-800",
      verified: "bg-green-100 text-green-800",
    };
    return variants[status] || variants.pending;
  };

  const stats = {
    totalStudents: students.length,
    marksEntered: students.filter((s) => s.status === "entered" || s.status === "verified").length,
    verified: students.filter((s) => s.status === "verified").length,
    averageMarks:
      students.filter((s) => s.marks !== undefined).reduce((sum, s) => sum + (s.marks || 0), 0) /
        students.filter((s) => s.marks !== undefined).length || 0,
  };

  const completionPercentage = (stats.marksEntered / stats.totalStudents) * 100;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Marks Entry</h1>
            <p className="text-gray-600">Enter and manage student marks for exams</p>
          </div>
          {selectedExam && (
            <Button onClick={handleBulkSave} className="flex items-center gap-2">
              <FaSave className="w-4 h-4" />
              Save All Marks
            </Button>
          )}
        </div>

        {/* Exam Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Select Exam</CardTitle>
            <CardDescription>Choose an exam to enter marks for</CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              value={selectedExam?.id || ""}
              onValueChange={(value) => {
                const exam = mockExams.find((e) => e.id === value);
                setSelectedExam(exam || null);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select an exam" />
              </SelectTrigger>
              <SelectContent>
                {mockExams.map((exam) => (
                  <SelectItem key={exam.id} value={exam.id}>
                    <div className="flex items-center justify-between w-full">
                      <span>
                        {exam.subject} - {exam.class}
                      </span>
                      <Badge
                        className={
                          exam.status === "completed" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                        }
                      >
                        {exam.status}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {selectedExam && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                  <FaUsers className="h-4 w-4 text-gray-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalStudents}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Marks Entered</CardTitle>
                  <FaCheckCircle className="h-4 w-4 text-gray-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">{stats.marksEntered}</div>
                  <Progress value={completionPercentage} className="mt-2" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Verified</CardTitle>
                  <FaAward className="h-4 w-4 text-gray-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{stats.verified}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Marks</CardTitle>
                  <FaChartLine className="h-4 w-4 text-gray-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.averageMarks.toFixed(1)}</div>
                  <p className="text-xs text-gray-500">Out of {selectedExam.totalMarks}</p>
                </CardContent>
              </Card>
            </div>

            {/* Exam Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FaBookOpen className="w-5 h-5" />
                  {selectedExam.subject} - {selectedExam.class}
                </CardTitle>
                <CardDescription>
                  Total Marks: {selectedExam.totalMarks} | Examiner: {selectedExam.examiner} | Date:{" "}
                  {new Date(selectedExam.date).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="entered">Entered</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Marks Entry Table */}
            <Card>
              <CardHeader>
                <CardTitle>Student Marks</CardTitle>
                <CardDescription>Enter marks for {filteredStudents.length} students</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Roll Number</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Marks (/{selectedExam.totalMarks})</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>Remarks</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.rollNumber}</TableCell>
                        <TableCell>{student.name}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max={selectedExam.totalMarks}
                            value={student.marks || ""}
                            onChange={(e) => handleMarksChange(student.id, e.target.value)}
                            className="w-20"
                            placeholder="0"
                          />
                        </TableCell>
                        <TableCell>
                          {student.grade && (
                            <Badge variant="outline" className="font-medium">
                              {student.grade}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Input
                            value={student.remarks || ""}
                            onChange={(e) => handleRemarksChange(student.id, e.target.value)}
                            placeholder="Add remarks..."
                            className="w-32"
                          />
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(student.status)}>{student.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => openEditDialog(student)}>
                            <FaEdit className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </>
        )}

        {/* Edit Marks Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Marks</DialogTitle>
              <DialogDescription>Update marks and remarks for {selectedStudent?.name}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="marks">Marks (out of {selectedExam?.totalMarks})</Label>
                <Input
                  id="marks"
                  type="number"
                  min="0"
                  max={selectedExam?.totalMarks}
                  value={editMarks}
                  onChange={(e) => setEditMarks(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="remarks">Remarks</Label>
                <Textarea
                  id="remarks"
                  value={editRemarks}
                  onChange={(e) => setEditRemarks(e.target.value)}
                  placeholder="Add remarks about the student's performance..."
                />
              </div>
              {editMarks && selectedExam && (
                <div className="p-3 bg-gray-50 rounded-md">
                  <p className="text-sm text-gray-600">
                    Grade:{" "}
                    <span className="font-semibold">
                      {calculateGrade(Number.parseInt(editMarks) || 0, selectedExam.totalMarks)}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Percentage:{" "}
                    <span className="font-semibold">
                      {(((Number.parseInt(editMarks) || 0) / selectedExam.totalMarks) * 100).toFixed(1)}%
                    </span>
                  </p>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleEditSave}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}