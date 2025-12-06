import { useState } from "react";
import {
  Download,
  Filter,
  Search,
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  PieChart,
  BarChart3,
} from "lucide-react";
import { DashboardLayout } from "../DashboardLayout";

const FeeCollectionReports = () => {
  // Mock data for fee collection reports
  const feeCollectionData = [
    {
      studentId: "STU001",
      studentName: "Alice Johnson",
      class: "10-A",
      totalFees: 15000,
      paidAmount: 15000,
      pendingAmount: 0,
      lastPaymentDate: "2024-01-15",
      paymentMethod: "Online",
      status: "Paid",
      dueDate: "2024-01-31",
    },
    {
      studentId: "STU002",
      studentName: "Bob Smith",
      class: "10-A",
      totalFees: 15000,
      paidAmount: 10000,
      pendingAmount: 5000,
      lastPaymentDate: "2024-01-10",
      paymentMethod: "Cash",
      status: "Partial",
      dueDate: "2024-01-31",
    },
    {
      studentId: "STU003",
      studentName: "Carol Davis",
      class: "9-B",
      totalFees: 14000,
      paidAmount: 0,
      pendingAmount: 14000,
      lastPaymentDate: null,
      paymentMethod: null,
      status: "Pending",
      dueDate: "2024-01-31",
    },
  ];

  const monthlyCollectionData = [
    { month: "Jan 2024", collected: 450000, target: 500000, percentage: 90 },
    { month: "Feb 2024", collected: 480000, target: 500000, percentage: 96 },
    { month: "Mar 2024", collected: 520000, target: 500000, percentage: 104 },
    { month: "Apr 2024", collected: 470000, target: 500000, percentage: 94 },
    { month: "May 2024", collected: 510000, target: 500000, percentage: 102 },
    { month: "Jun 2024", collected: 495000, target: 500000, percentage: 99 },
  ];

  const paymentMethodStats = [
    { method: "Online", amount: 1200000, percentage: 45, count: 850 },
    { method: "Cash", amount: 800000, percentage: 30, count: 650 },
    { method: "Cheque", amount: 450000, percentage: 17, count: 280 },
    { method: "Bank Transfer", amount: 215000, percentage: 8, count: 120 },
  ];

  const reportStats = {
    totalCollection: 2665000,
    targetCollection: 3000000,
    pendingAmount: 335000,
    collectionRate: 88.8,
    totalStudents: 1250,
    paidStudents: 1050,
    partialPaidStudents: 125,
    pendingStudents: 75,
    overdueAmount: 125000,
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [reportType, setReportType] = useState("overview");

  const filteredFeeData = feeCollectionData.filter((record) => {
    const matchesSearch =
      record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === "all" || record.class === selectedClass;
    const matchesStatus = selectedStatus === "all" || record.status.toLowerCase() === selectedStatus;

    return matchesSearch && matchesClass && matchesStatus;
  });

  const handleExportReport = (format) => {
    console.log(`Exporting fee collection report as ${format}`);
    // Implementation for export functionality
  };

  // Custom UI components
  const Button = ({ children, onClick, variant = "default", size = "default", className = "", ...props }) => {
    const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const variantClasses = {
      default: "bg-blue-600 text-white hover:bg-blue-700",
      outline: "border border-gray-300 bg-white hover:bg-gray-50",
      secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
      destructive: "bg-red-600 text-white hover:bg-red-700",
    };
    const sizeClasses = {
      default: "h-10 px-4 py-2",
      sm: "h-9 px-3 rounded-md text-sm",
      lg: "h-11 px-8 rounded-md",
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
      destructive: "bg-red-100 text-red-800",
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

  const Progress = ({ value, className = "", ...props }) => {
    return (
      <div className={`w-full bg-gray-200 rounded-full h-2 ${className}`} {...props}>
        <div
          className="bg-blue-600 h-2 rounded-full"
          style={{ width: `${value}%` }}
        ></div>
      </div>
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
      <div className={`inline-flex items-center justify-between rounded-md bg-gray-100 p-1  ${className}`}>
        {children}
      </div>
    );
  };


  const TabsTrigger = ({ children, value, className = "", ...props }) => {
    return (
      <button
        className={`inline-flex items-center justify-between whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
          value === reportType ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
        } ${className}`}
        onClick={() => setReportType(value)}
        {...props}
      >
        {children}
      </button>
    );
  };



  const TabsContent = ({ children, value, className = "" }) => {
    return (
      <div className={`${value === reportType ? "block" : "hidden"} ${className}`}>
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
          <h1 className="text-3xl font-bold text-gray-900">Fee Collection Reports</h1>
          <p className="text-gray-600">Track and analyze fee collection performance</p>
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

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Collection</p>
                <p className="text-2xl font-bold text-gray-900">₹{reportStats.totalCollection.toLocaleString()}</p>
                <p className="text-xs text-green-600">{reportStats.collectionRate}% of target</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending Amount</p>
                <p className="text-2xl font-bold text-gray-900">₹{reportStats.pendingAmount.toLocaleString()}</p>
                <p className="text-xs text-red-600">{reportStats.pendingStudents} students</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Paid Students</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.paidStudents}</p>
                <p className="text-xs text-blue-600">
                  {((reportStats.paidStudents / reportStats.totalStudents) * 100).toFixed(1)}% of total
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Overdue Amount</p>
                <p className="text-2xl font-bold text-gray-900">₹{reportStats.overdueAmount.toLocaleString()}</p>
                <p className="text-xs text-orange-600">Requires attention</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Collection Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Collection Progress</CardTitle>
          <CardDescription>Monthly fee collection vs targets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {monthlyCollectionData.map((month) => (
              <div key={month.month} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{month.month}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">
                      ₹{month.collected.toLocaleString()} / ₹{month.target.toLocaleString()}
                    </span>
                    <Badge
                      variant={
                        month.percentage >= 100 ? "default" : month.percentage >= 90 ? "secondary" : "destructive"
                      }
                    >
                      {month.percentage}%
                    </Badge>
                  </div>
                </div>
                <Progress value={month.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Report Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
              </Select>
            </div>

            <div>
              <Label htmlFor="status">Payment Status</Label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="partial">Partial</option>
                <option value="pending">Pending</option>
              </Select>
            </div>

            <div>
              <Label htmlFor="month">Month</Label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <option value="all">All Months</option>
                <option value="january">January 2024</option>
                <option value="february">February 2024</option>
                <option value="march">March 2024</option>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Content */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Collection Analysis</CardTitle>
          <CardDescription>
            Showing {filteredFeeData.length} of {feeCollectionData.length} records
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={reportType} onValueChange={setReportType}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="detailed">Detailed</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="defaulters">Defaulters</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <PieChart className="w-5 h-5" />
                      Payment Methods
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {paymentMethodStats.map((method) => (
                        <div key={method.method} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">{method.method}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-600">₹{method.amount.toLocaleString()}</span>
                              <Badge variant="outline">{method.percentage}%</Badge>
                            </div>
                          </div>
                          <Progress value={method.percentage} className="h-2" />
                          <p className="text-xs text-gray-500">{method.count} transactions</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Collection Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span>Fully Paid</span>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">{reportStats.paidStudents}</p>
                          <p className="text-xs text-gray-600">students</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Clock className="w-5 h-5 text-yellow-600" />
                          <span>Partially Paid</span>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-yellow-600">{reportStats.partialPaidStudents}</p>
                          <p className="text-xs text-gray-600">students</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                          <span>Pending</span>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-red-600">{reportStats.pendingStudents}</p>
                          <p className="text-xs text-gray-600">students</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="detailed" className="mt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Total Fees</TableHead>
                      <TableHead>Paid Amount</TableHead>
                      <TableHead>Pending</TableHead>
                      <TableHead>Last Payment</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredFeeData.map((record) => (
                      <TableRow key={record.studentId}>
                        <TableCell className="font-medium">{record.studentId}</TableCell>
                        <TableCell>{record.studentName}</TableCell>
                        <TableCell>{record.class}</TableCell>
                        <TableCell>₹{record.totalFees.toLocaleString()}</TableCell>
                        <TableCell>₹{record.paidAmount.toLocaleString()}</TableCell>
                        <TableCell>₹{record.pendingAmount.toLocaleString()}</TableCell>
                        <TableCell>{record.lastPaymentDate || "N/A"}</TableCell>
                        <TableCell>{record.paymentMethod || "N/A"}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              record.status === "Paid"
                                ? "default"
                                : record.status === "Partial"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {record.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Collection Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>This Month</span>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 font-medium">+12%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Last Month</span>
                        <div className="flex items-center gap-2">
                          <TrendingDown className="w-4 h-4 text-red-600" />
                          <span className="text-red-600 font-medium">-5%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Average Collection</span>
                        <span className="font-medium">₹485,000</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Class-wise Collection</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Class 10-A</span>
                        <Badge>95% collected</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Class 10-B</span>
                        <Badge>92% collected</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Class 9-A</span>
                        <Badge>88% collected</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Class 9-B</span>
                        <Badge variant="secondary">85% collected</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Payment Efficiency</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>On-time Payments</span>
                        <Badge variant="default">78%</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Late Payments</span>
                        <Badge variant="secondary">15%</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Overdue</span>
                        <Badge variant="destructive">7%</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="defaulters" className="mt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Overdue Amount</TableHead>
                      <TableHead>Days Overdue</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredFeeData
                      .filter((record) => record.status === "Pending" || record.pendingAmount > 0)
                      .map((record) => (
                        <TableRow key={record.studentId}>
                          <TableCell className="font-medium">{record.studentId}</TableCell>
                          <TableCell>{record.studentName}</TableCell>
                          <TableCell>{record.class}</TableCell>
                          <TableCell className="text-red-600 font-medium">
                            ₹{record.pendingAmount.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <Badge variant="destructive">15 days</Badge>
                          </TableCell>
                          <TableCell>{record.dueDate}</TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              Contact
                            </Button>
                          </TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              Send Reminder
                            </Button>
                          </TableCell>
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

export default FeeCollectionReports;