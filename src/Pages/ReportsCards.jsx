"use client"

import { useState } from "react";
import { FaFileAlt, FaDownload, FaEye, FaPaperPlane, FaUsers, FaAward, FaSearch, FaSchool, FaEnvelope } from "react-icons/fa";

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
      className={`flex h-10 w-full  rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 ">
      <div className="bg-white rounded-lg shadow-xl max-w-xl w-full max-h-[90vh] overflow-y-auto">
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
      className={`flex flex-1 h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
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

const Checkbox = ({ checked, onCheckedChange, className = "", ...props }) => {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onCheckedChange(e.target.checked)}
      className={`h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 ${className}`}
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

const mockStudents = [
  {
    id: "1",
    name: "John Smith",
    rollNumber: "2024001",
    class: "Grade 10",
    section: "A",
    fatherName: "Robert Smith",
    motherName: "Mary Smith",
    address: "123 Main St, City",
    phone: "+1234567890",
    email: "john.smith@email.com",
    subjects: [
      { subject: "Mathematics", marks: 85, totalMarks: 100, grade: "A", remarks: "Excellent" },
      { subject: "English", marks: 78, totalMarks: 100, grade: "B+", remarks: "Good" },
      { subject: "Science", marks: 92, totalMarks: 100, grade: "A+", remarks: "Outstanding" },
      { subject: "History", marks: 76, totalMarks: 100, grade: "B+", remarks: "Good" },
      { subject: "Geography", marks: 88, totalMarks: 100, grade: "A", remarks: "Very Good" },
    ],
    overallGrade: "A",
    percentage: 83.8,
    rank: 5,
    attendance: 95,
    reportStatus: "generated",
  },
  {
    id: "2",
    name: "Emma Johnson",
    rollNumber: "2024002",
    class: "Grade 10",
    section: "A",
    fatherName: "David Johnson",
    motherName: "Lisa Johnson",
    address: "456 Oak Ave, City",
    phone: "+1234567891",
    email: "emma.johnson@email.com",
    subjects: [
      { subject: "Mathematics", marks: 95, totalMarks: 100, grade: "A+", remarks: "Outstanding" },
      { subject: "English", marks: 89, totalMarks: 100, grade: "A", remarks: "Excellent" },
      { subject: "Science", marks: 97, totalMarks: 100, grade: "A+", remarks: "Outstanding" },
      { subject: "History", marks: 85, totalMarks: 100, grade: "A", remarks: "Excellent" },
      { subject: "Geography", marks: 91, totalMarks: 100, grade: "A+", remarks: "Outstanding" },
    ],
    overallGrade: "A+",
    percentage: 91.4,
    rank: 1,
    attendance: 98,
    reportStatus: "published",
  },
  {
    id: "3",
    name: "Michael Brown",
    rollNumber: "2024003",
    class: "Grade 10",
    section: "A",
    fatherName: "James Brown",
    motherName: "Sarah Brown",
    address: "789 Pine St, City",
    phone: "+1234567892",
    email: "michael.brown@email.com",
    subjects: [
      { subject: "Mathematics", marks: 72, totalMarks: 100, grade: "B+", remarks: "Good" },
      { subject: "English", marks: 68, totalMarks: 100, grade: "B", remarks: "Satisfactory" },
      { subject: "Science", marks: 75, totalMarks: 100, grade: "B+", remarks: "Good" },
      { subject: "History", marks: 70, totalMarks: 100, grade: "B", remarks: "Satisfactory" },
      { subject: "Geography", marks: 73, totalMarks: 100, grade: "B+", remarks: "Good" },
    ],
    overallGrade: "B+",
    percentage: 71.6,
    rank: 15,
    attendance: 92,
    reportStatus: "draft",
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
const terms = ["First Term", "Second Term", "Third Term", "Annual"];
const templates = ["Standard", "Detailed", "Summary", "Parent-Friendly"];

export default function ReportCards() {
  const [students, setStudents] = useState(mockStudents);
  const [selectedClass, setSelectedClass] = useState("Grade 10");
  const [selectedTerm, setSelectedTerm] = useState("First Term");
  const [selectedTemplate, setSelectedTemplate] = useState("Standard");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewStudent, setPreviewStudent] = useState(null);
  const [isBulkActionOpen, setIsBulkActionOpen] = useState(false);

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = student.class === selectedClass;
    const matchesStatus = filterStatus === "all" || student.reportStatus === filterStatus;
    return matchesSearch && matchesClass && matchesStatus;
  });

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedStudents(filteredStudents.map((s) => s.id));
    } else {
      setSelectedStudents([]);
    }
  };

  const handleSelectStudent = (studentId, checked) => {
    if (checked) {
      setSelectedStudents([...selectedStudents, studentId]);
    } else {
      setSelectedStudents(selectedStudents.filter((id) => id !== studentId));
    }
  };

  const handleBulkGenerate = () => {
    setStudents(
      students.map((student) =>
        selectedStudents.includes(student.id) ? { ...student, reportStatus: "generated" } : student,
      ),
    );
    setSelectedStudents([]);
    setIsBulkActionOpen(false);
  };

  const handleBulkPublish = () => {
    setStudents(
      students.map((student) =>
        selectedStudents.includes(student.id) && student.reportStatus === "generated"
          ? { ...student, reportStatus: "published" }
          : student,
      ),
    );
    setSelectedStudents([]);
    setIsBulkActionOpen(false);
  };

  const handleBulkSend = () => {
    setStudents(
      students.map((student) =>
        selectedStudents.includes(student.id) && student.reportStatus === "published"
          ? { ...student, reportStatus: "sent" }
          : student,
      ),
    );
    setSelectedStudents([]);
    setIsBulkActionOpen(false);
  };

  const getStatusBadge = (status) => {
    const variants = {
      draft: "bg-gray-100 text-gray-800",
      generated: "bg-blue-100 text-blue-800",
      published: "bg-green-100 text-green-800",
      sent: "bg-purple-100 text-purple-800",
    };
    return variants[status] || variants.draft;
  };

  const getGradeBadge = (grade) => {
    const variants = {
      "A+": "bg-green-100 text-green-800",
      A: "bg-blue-100 text-blue-800",
      "B+": "bg-yellow-100 text-yellow-800",
      B: "bg-orange-100 text-orange-800",
      "C+": "bg-red-100 text-red-800",
      C: "bg-red-200 text-red-900",
      F: "bg-red-300 text-red-900",
    };
    return variants[grade] || variants.C;
  };

  const stats = {
    totalStudents: filteredStudents.length,
    generated: filteredStudents.filter((s) => s.reportStatus === "generated").length,
    published: filteredStudents.filter((s) => s.reportStatus === "published").length,
    sent: filteredStudents.filter((s) => s.reportStatus === "sent").length,
  };

  const completionPercentage = ((stats.generated + stats.published + stats.sent) / stats.totalStudents) * 100;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Report Cards</h1>
            <p className="text-gray-600">Generate and publish student report cards</p>
          </div>
          <div className="flex items-center gap-2">
            {selectedStudents.length > 0 && (
              <Button variant="outline" onClick={() => setIsBulkActionOpen(true)}>
                Bulk Actions ({selectedStudents.length})
              </Button>
            )}
          </div>
        </div>

        {/* Configuration */}
        <Card>
          <CardHeader>
            <CardTitle>Report Configuration</CardTitle>
            <CardDescription>Configure report card settings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Class</Label>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger>
                    <SelectValue />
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
                <Label>Term</Label>
                <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {terms.map((term) => (
                      <SelectItem key={term} value={term}>
                        {term}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Template</Label>
                <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {templates.map((template) => (
                      <SelectItem key={template} value={template}>
                        {template}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Academic Year</Label>
                <Select defaultValue="2023-2024">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2023-2024">2023-2024</SelectItem>
                    <SelectItem value="2024-2025">2024-2025</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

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
              <CardTitle className="text-sm font-medium">Generated</CardTitle>
              <FaFileAlt className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.generated}</div>
              <Progress value={completionPercentage} className="mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Published</CardTitle>
              <FaAward className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.published}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sent</CardTitle>
              <FaEnvelope className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{stats.sent}</div>
            </CardContent>
          </Card>
        </div>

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
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="generated">Generated</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="sent">Sent</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Students Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Student Report Cards</span>
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={selectedStudents.length === filteredStudents.length && filteredStudents.length > 0}
                  onCheckedChange={handleSelectAll}
                />
                <span className="text-sm text-gray-500">Select All</span>
              </div>
            </CardTitle>
            <CardDescription>
              Showing {filteredStudents.length} students in {selectedClass}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedStudents.length === filteredStudents.length && filteredStudents.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Roll No.</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Overall Grade</TableHead>
                  <TableHead>Percentage</TableHead>
                  <TableHead>Rank</TableHead>
                  <TableHead>Attendance</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedStudents.includes(student.id)}
                        onChange={(e) => handleSelectStudent(student.id, e.target.checked)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{student.rollNumber}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>
                      <Badge className={getGradeBadge(student.overallGrade)}>{student.overallGrade}</Badge>
                    </TableCell>
                    <TableCell>{student.percentage.toFixed(1)}%</TableCell>
                    <TableCell>#{student.rank}</TableCell>
                    <TableCell>{student.attendance}%</TableCell>
                    <TableCell>
                      <Badge className={getStatusBadge(student.reportStatus)}>{student.reportStatus}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setPreviewStudent(student);
                            setIsPreviewOpen(true);
                          }}
                        >
                          <FaEye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <FaDownload className="w-4 h-4" />
                        </Button>
                        {student.reportStatus === "published" && (
                          <Button variant="ghost" size="sm">
                            <FaPaperPlane className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Report Card Preview Dialog */}
        <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Report Card Preview</DialogTitle>
              <DialogDescription>
                {previewStudent?.name} - {selectedTerm} {new Date().getFullYear()}
              </DialogDescription>
            </DialogHeader>
            {previewStudent && (
              <div className="space-y-6 p-6 bg-white">
                {/* School Header */}
                <div className="text-center border-b pb-4">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <FaSchool className="w-8 h-8 text-blue-600" />
                    <h2 className="text-2xl font-bold text-gray-900">EduManage School</h2>
                  </div>
                  <p className="text-gray-600">Academic Excellence • Character Development • Future Leaders</p>
                  <h3 className="text-xl font-semibold mt-2">Student Report Card</h3>
                  <p className="text-sm text-gray-500">{selectedTerm} - Academic Year 2023-2024</p>
                </div>

                {/* Student Information */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Student Information</h4>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="font-medium">Name:</span> {previewStudent.name}
                      </p>
                      <p>
                        <span className="font-medium">Roll Number:</span> {previewStudent.rollNumber}
                      </p>
                      <p>
                        <span className="font-medium">Class:</span> {previewStudent.class} - Section{" "}
                        {previewStudent.section}
                      </p>
                      <p>
                        <span className="font-medium">Father's Name:</span> {previewStudent.fatherName}
                      </p>
                      <p>
                        <span className="font-medium">Mother's Name:</span> {previewStudent.motherName}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Academic Summary</h4>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="font-medium">Overall Grade:</span>
                        <Badge className={`ml-2 ${getGradeBadge(previewStudent.overallGrade)}`}>
                          {previewStudent.overallGrade}
                        </Badge>
                      </p>
                      <p>
                        <span className="font-medium">Percentage:</span> {previewStudent.percentage.toFixed(1)}%
                      </p>
                      <p>
                        <span className="font-medium">Class Rank:</span> #{previewStudent.rank}
                      </p>
                      <p>
                        <span className="font-medium">Attendance:</span> {previewStudent.attendance}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* Subject Marks */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Subject-wise Performance</h4>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Subject</TableHead>
                        <TableHead>Marks Obtained</TableHead>
                        <TableHead>Total Marks</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Remarks</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {previewStudent.subjects.map((subject, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{subject.subject}</TableCell>
                          <TableCell>{subject.marks}</TableCell>
                          <TableCell>{subject.totalMarks}</TableCell>
                          <TableCell>
                            <Badge className={getGradeBadge(subject.grade)}>{subject.grade}</Badge>
                          </TableCell>
                          <TableCell>{subject.remarks}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Footer */}
                <div className="border-t pt-4 text-center text-sm text-gray-500">
                  <p>Generated on {new Date().toLocaleDateString()}</p>
                  <p className="mt-2">This is a computer-generated report card. No signature is required.</p>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsPreviewOpen(false)}>
                Close
              </Button>
              <Button>
                <FaDownload className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Bulk Actions Dialog */}
        <Dialog open={isBulkActionOpen} onOpenChange={setIsBulkActionOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Bulk Actions</DialogTitle>
              <DialogDescription>Perform actions on {selectedStudents.length} selected students</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Button onClick={handleBulkGenerate} className="w-full justify-start">
                <FaFileAlt className="w-4 h-4 mr-2" />
                Generate Report Cards
              </Button>
              <Button onClick={handleBulkPublish} className="w-full justify-start">
                <FaAward className="w-4 h-4 mr-2" />
                Publish Report Cards
              </Button>
              <Button onClick={handleBulkSend} className="w-full justify-start">
                <FaPaperPlane className="w-4 h-4 mr-2" />
                Send to Parents
              </Button>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsBulkActionOpen(false)}>
                Cancel
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}