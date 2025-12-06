import { useState } from "react";
import {
  Download,
  Filter,
  Search,
  Users,
  FileText,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { DashboardLayout } from "../DashboardLayout";

const StudentReports = () => {
  // Mock data for student reports
  const studentData = [
    {
      id: "STU001",
      name: "Alice Johnson",
      class: "10-A",
      rollNumber: "001",
      dateOfBirth: "2008-05-15",
      gender: "Female",
      address: "123 Main St, City",
      phone: "+1234567890",
      email: "alice.johnson@email.com",
      parentName: "Robert Johnson",
      parentPhone: "+1234567891",
      admissionDate: "2023-04-01",
      status: "Active",
      bloodGroup: "A+",
      religion: "Christianity",
      category: "General",
    },
    {
      id: "STU002",
      name: "Bob Smith",
      class: "10-A",
      rollNumber: "002",
      dateOfBirth: "2008-08-22",
      gender: "Male",
      address: "456 Oak Ave, City",
      phone: "+1234567892",
      email: "bob.smith@email.com",
      parentName: "Mary Smith",
      parentPhone: "+1234567893",
      admissionDate: "2023-04-01",
      status: "Active",
      bloodGroup: "B+",
      religion: "Christianity",
      category: "General",
    },
    {
      id: "STU003",
      name: "Carol Davis",
      class: "9-B",
      rollNumber: "015",
      dateOfBirth: "2009-02-10",
      gender: "Female",
      address: "789 Pine St, City",
      phone: "+1234567894",
      email: "carol.davis@email.com",
      parentName: "James Davis",
      parentPhone: "+1234567895",
      admissionDate: "2023-04-01",
      status: "Active",
      bloodGroup: "O+",
      religion: "Christianity",
      category: "OBC",
    },
  ];

  const reportStats = {
    totalStudents: 1250,
    activeStudents: 1198,
    inactiveStudents: 52,
    maleStudents: 625,
    femaleStudents: 625,
    newAdmissions: 85,
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("all");
  const [selectedGender, setSelectedGender] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [reportType, setReportType] = useState("detailed");

  const filteredStudents = studentData.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === "all" || student.class === selectedClass;
    const matchesGender =
      selectedGender === "all" || student.gender.toLowerCase() === selectedGender;
    const matchesStatus =
      selectedStatus === "all" || student.status.toLowerCase() === selectedStatus;

    return matchesSearch && matchesClass && matchesGender && matchesStatus;
  });

  const handleExportReport = (format) => {
    console.log(`Exporting student report as ${format}`);
    // Implementation for export functionality
  };

  // Custom UI components
  const Button = ({ children, onClick, variant = "default", className = "", ...props }) => {
    const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const variantClasses = {
      default: "bg-blue-600 text-white hover:bg-blue-700",
      outline: "border border-gray-300 bg-white hover:bg-gray-50",
      secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
    };

    return (
      <button
        className={`${baseClasses} ${variantClasses[variant]} px-4 py-2 text-sm ${className}`}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  };

  const Card = ({ children, className = "", ...props }) => {
    return (
      <div
        className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  };

  const CardHeader = ({ children, className = "" }) => {
    return <div className={`border-b p-6 ${className}`}>{children}</div>;
  };

  const CardTitle = ({ children, className = "" }) => {
    return <h3 className={`text-lg font-semibold ${className}`}>{children}</h3>;
  };

  const CardDescription = ({ children, className = "" }) => {
    return <p className={`text-sm text-gray-500 ${className}`}>{children}</p>;
  };

  const CardContent = ({ children, className = "" }) => {
    return <div className={`p-6 ${className}`}>{children}</div>;
  };

  const Input = ({ className = "", ...props }) => {
    return (
      <input
        className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
    );
  };

  const Label = ({ children, className = "", ...props }) => {
    return (
      <label
        className={`block text-sm font-medium text-gray-700 mb-1 ${className}`}
        {...props}
      >
        {children}
      </label>
    );
  };

  const Select = ({ children, value, onValueChange, className = "" }) => {
    return (
      <select
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      >
        {children}
      </select>
    );
  };

  const Badge = ({ children, variant = "default", className = "", ...props }) => {
    const variantClasses = {
      default: "bg-blue-100 text-blue-800",
      secondary: "bg-gray-100 text-gray-800",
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

  const Tabs = ({ children, value, onValueChange, className = "" }) => {
    return (
      <div className={className}>
        {children}
      </div>
    );
  };

  const TabsList = ({ children, className = "" }) => {
    return (
      <div className={`inline-flex items-center justify-center rounded-md bg-gray-100 p-1 ${className}`}>
        {children}
      </div>
    );
  };

  const TabsTrigger = ({ children, value, className = "", ...props }) => {
    return (
      <button
        className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  };

  const TabsContent = ({ children, value, className = "" }) => {
    return (
      <div className={`mt-4 ${className}`}>
        {children}
      </div>
    );
  };

  const Table = ({ children, className = "" }) => {
    return (
      <div className={`w-full overflow-auto ${className}`}>
        <table className="w-full caption-bottom text-sm">{children}</table>
      </div>
    );
  };

  const TableHeader = ({ children, className = "" }) => {
    return <thead className={className}>{children}</thead>;
  };

  const TableBody = ({ children, className = "" }) => {
    return <tbody className={className}>{children}</tbody>;
  };

  const TableRow = ({ children, className = "" }) => {
    return <tr className={`border-b ${className}`}>{children}</tr>;
  };

  const TableHead = ({ children, className = "" }) => {
    return (
      <th
        className={`h-12 px-4 text-left align-middle font-medium text-gray-500 [&:has([role=checkbox])]:pr-0 ${className}`}
      >
        {children}
      </th>
    );
  };

  const TableCell = ({ children, className = "" }) => {
    return (
      <td className={`p-4 align-middle [&:has([role=checkbox])]:pr-0 ${className}`}>
        {children}
      </td>
    );
  };

  return (<DashboardLayout>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Student Reports</h1>
          <p className="text-gray-600">Generate and view comprehensive student reports</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => handleExportReport("pdf")} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button onClick={() => handleExportReport("excel")} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Students</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.totalStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <UserCheck className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.activeStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <Users className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Inactive</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.inactiveStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Male</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.maleStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-pink-100 rounded-lg">
                <Users className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Female</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.femaleStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">New Admissions</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.newAdmissions}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Report Types */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Report Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <Label htmlFor="search">Search Students</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="search"
                  placeholder="Search by name or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="class">Class</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <option value="all">All Classes</option>
                <option value="9-A">Class 9-A</option>
                <option value="9-B">Class 9-B</option>
                <option value="10-A">Class 10-A</option>
                <option value="10-B">Class 10-B</option>
                <option value="11-A">Class 11-A</option>
                <option value="12-A">Class 12-A</option>
              </Select>
            </div>

            <div>
              <Label htmlFor="gender">Gender</Label>
              <Select value={selectedGender} onValueChange={setSelectedGender}>
                <option value="all">All Genders</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </Select>
            </div>

            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </Select>
            </div>

            <div>
              <Label htmlFor="reportType">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <option value="detailed">Detailed Report</option>
                <option value="summary">Summary Report</option>
                <option value="contact">Contact List</option>
                <option value="demographic">Demographic Report</option>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Student List Report
          </CardTitle>
          <CardDescription>
            Showing {filteredStudents.length} of {studentData.length} students
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={reportType} onValueChange={setReportType}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="detailed">Detailed</TabsTrigger>
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
              <TabsTrigger value="demographic">Demographic</TabsTrigger>
            </TabsList>

            <TabsContent value="detailed" className="mt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Roll No.</TableHead>
                      <TableHead>Gender</TableHead>
                      <TableHead>Date of Birth</TableHead>
                      <TableHead>Parent Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.id}</TableCell>
                        <TableCell>{student.name}</TableCell>
                        <TableCell>{student.class}</TableCell>
                        <TableCell>{student.rollNumber}</TableCell>
                        <TableCell>{student.gender}</TableCell>
                        <TableCell>{student.dateOfBirth}</TableCell>
                        <TableCell>{student.parentName}</TableCell>
                        <TableCell>{student.phone}</TableCell>
                        <TableCell>
                          <Badge variant={student.status === "Active" ? "default" : "secondary"}>
                            {student.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="summary" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Class-wise Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Class 9-A</span>
                        <Badge>45 students</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Class 9-B</span>
                        <Badge>42 students</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Class 10-A</span>
                        <Badge>48 students</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Class 10-B</span>
                        <Badge>44 students</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Gender Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Male Students</span>
                        <Badge variant="outline">{reportStats.maleStudents}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Female Students</span>
                        <Badge variant="outline">{reportStats.femaleStudents}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Total</span>
                        <Badge>{reportStats.totalStudents}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Status Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Active Students</span>
                        <Badge variant="default">{reportStats.activeStudents}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Inactive Students</span>
                        <Badge variant="secondary">{reportStats.inactiveStudents}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>New Admissions</span>
                        <Badge variant="outline">{reportStats.newAdmissions}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="contact" className="mt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Student Phone</TableHead>
                      <TableHead>Student Email</TableHead>
                      <TableHead>Parent Name</TableHead>
                      <TableHead>Parent Phone</TableHead>
                      <TableHead>Address</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.name}</TableCell>
                        <TableCell>{student.class}</TableCell>
                        <TableCell>{student.phone}</TableCell>
                        <TableCell>{student.email}</TableCell>
                        <TableCell>{student.parentName}</TableCell>
                        <TableCell>{student.parentPhone}</TableCell>
                        <TableCell>{student.address}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="demographic" className="mt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Gender</TableHead>
                      <TableHead>Date of Birth</TableHead>
                      <TableHead>Blood Group</TableHead>
                      <TableHead>Religion</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Admission Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.name}</TableCell>
                        <TableCell>{student.class}</TableCell>
                        <TableCell>{student.gender}</TableCell>
                        <TableCell>{student.dateOfBirth}</TableCell>
                        <TableCell>{student.bloodGroup}</TableCell>
                        <TableCell>{student.religion}</TableCell>
                        <TableCell>{student.category}</TableCell>
                        <TableCell>{student.admissionDate}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      </div>
      </DashboardLayout>
  );
};

export default StudentReports;