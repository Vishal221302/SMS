import { useState } from "react";
import {
  FaExclamationTriangle,
  FaClock,
  FaDollarSign,
  FaUsers,
  FaSearch,
  FaEnvelope,
  FaPhone,
  FaCreditCard,
  FaCalendarAlt,
  FaEye,
  FaPaperPlane,
} from "react-icons/fa";
import { DashboardLayout } from "./DashboardLayout";

const PendingFees = () => {
  const mockPendingFees = [
    {
      id: "1",
      studentId: "STU001",
      studentName: "Rahul Sharma",
      className: "Class 5-A",
      grade: "5",
      parentContact: "+91 98765 43210",
      parentEmail: "parent.rahul@email.com",
      totalFeeAmount: 26000,
      paidAmount: 15000,
      pendingAmount: 11000,
      dueDate: "2024-01-20",
      daysPastDue: 5,
      feeBreakdown: [
        { feeType: "Library Fee", amount: 500, status: "pending" },
        { feeType: "Sports Fee", amount: 800, status: "pending" },
        { feeType: "Transport Fee", amount: 3000, status: "overdue" },
        { feeType: "Lab Fee", amount: 1500, status: "pending" },
        { feeType: "Miscellaneous", amount: 700, status: "pending" },
      ],
      lastReminderSent: "2024-01-18",
      status: "overdue",
      academicYear: "2024-25",
    },
    {
      id: "2",
      studentId: "STU002",
      studentName: "Priya Patel",
      className: "Class 3-B",
      grade: "3",
      parentContact: "+91 87654 32109",
      parentEmail: "parent.priya@email.com",
      totalFeeAmount: 22000,
      paidAmount: 8000,
      pendingAmount: 14000,
      dueDate: "2024-02-01",
      daysPastDue: 0,
      feeBreakdown: [
        { feeType: "Tuition Fee", amount: 12000, status: "pending" },
        { feeType: "Exam Fee", amount: 1000, status: "pending" },
        { feeType: "Sports Fee", amount: 1000, status: "pending" },
      ],
      status: "pending",
      academicYear: "2024-25",
    },
    {
      id: "3",
      studentId: "STU003",
      studentName: "Amit Kumar",
      className: "Class 1-A",
      grade: "1",
      parentContact: "+91 76543 21098",
      parentEmail: "parent.amit@email.com",
      totalFeeAmount: 20000,
      paidAmount: 5000,
      pendingAmount: 15000,
      dueDate: "2024-01-10",
      daysPastDue: 15,
      feeBreakdown: [
        { feeType: "Tuition Fee", amount: 12000, status: "critical" },
        { feeType: "Admission Fee", amount: 3000, status: "overdue" },
      ],
      lastReminderSent: "2024-01-12",
      status: "critical",
      academicYear: "2024-25",
    },
  ];

  const [pendingFees, setPendingFees] = useState(mockPendingFees);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isReminderDialogOpen, setIsReminderDialogOpen] = useState(false);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [classFilter, setClassFilter] = useState("all");

  const [reminderData, setReminderData] = useState({
    message: "",
    sendVia: "email",
  });

  const [paymentData, setPaymentData] = useState({
    amount: "",
    paymentMethod: "",
    notes: "",
  });

  const handleSendReminder = () => {
    if (!selectedStudent) return;

    setPendingFees(
      pendingFees.map((fee) =>
        fee.id === selectedStudent.id ? { ...fee, lastReminderSent: new Date().toISOString().split("T")[0] } : fee
      )
    );

    setIsReminderDialogOpen(false);
    setReminderData({ message: "", sendVia: "email" });
    alert(`Reminder sent to ${selectedStudent.studentName}'s parents via ${reminderData.sendVia}`);
  };

  const handleRecordPayment = () => {
    if (!selectedStudent) return;

    const paymentAmount = Number(paymentData.amount);
    const updatedPendingAmount = selectedStudent.pendingAmount - paymentAmount;
    const updatedPaidAmount = selectedStudent.paidAmount + paymentAmount;

    setPendingFees(
      pendingFees.map((fee) =>
        fee.id === selectedStudent.id
          ? {
              ...fee,
              paidAmount: updatedPaidAmount,
              pendingAmount: updatedPendingAmount,
              status: updatedPendingAmount <= 0 ? "pending" : fee.status,
            }
          : fee
      )
    );

    setIsPaymentDialogOpen(false);
    setPaymentData({ amount: "", paymentMethod: "", notes: "" });
    alert(`Payment of ₹${paymentAmount.toLocaleString()} recorded for ${selectedStudent.studentName}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-blue-100 text-blue-800";
      case "overdue":
        return "bg-orange-100 text-orange-800";
      case "critical":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <FaClock className="h-4 w-4" />;
      case "overdue":
        return <FaExclamationTriangle className="h-4 w-4" />;
      case "critical":
        return <FaExclamationTriangle className="h-4 w-4 text-red-500" />;
      default:
        return <FaClock className="h-4 w-4" />;
    }
  };

  const filteredFees = pendingFees.filter((fee) => {
    const matchesSearch =
      fee.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fee.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fee.studentId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || fee.status === statusFilter;
    const matchesClass = classFilter === "all" || fee.className.includes(classFilter);

    return matchesSearch && matchesStatus && matchesClass;
  });

  const totalPendingAmount = pendingFees.reduce((sum, fee) => sum + fee.pendingAmount, 0);
  const totalOverdueAmount = pendingFees
    .filter((fee) => fee.status === "overdue" || fee.status === "critical")
    .reduce((sum, fee) => sum + fee.pendingAmount, 0);
  const criticalCount = pendingFees.filter((fee) => fee.status === "critical").length;
  const overdueCount = pendingFees.filter((fee) => fee.status === "overdue" || fee.status === "critical").length;

  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Pending Fees</h1>
            <p className="text-gray-600">Track and manage outstanding fee payments</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Total Pending</h3>
              <FaDollarSign className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">₹{totalPendingAmount.toLocaleString()}</div>
              <p className="text-xs text-gray-500">Outstanding amount</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Overdue Amount</h3>
              <FaExclamationTriangle className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">₹{totalOverdueAmount.toLocaleString()}</div>
              <p className="text-xs text-gray-500">Past due date</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Overdue Students</h3>
              <FaUsers className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">{overdueCount}</div>
              <p className="text-xs text-gray-500">Need attention</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Critical Cases</h3>
              <FaExclamationTriangle className="h-4 w-4 text-red-500" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">{criticalCount}</div>
              <p className="text-xs text-gray-500">Urgent action needed</p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search by student name, class, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 max-w-sm border rounded-md py-2 px-3 w-full"
              />
            </div>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-40 border rounded-md py-2 px-3"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
            <option value="critical">Critical</option>
          </select>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="w-40 border rounded-md py-2 px-3"
          >
            <option value="all">All Classes</option>
            <option value="1">Class 1</option>
            <option value="2">Class 2</option>
            <option value="3">Class 3</option>
            <option value="4">Class 4</option>
            <option value="5">Class 5</option>
          </select>
        </div>

        {/* Pending Fees Table */}
        <div className="border rounded-lg shadow-sm">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Pending Fee Records</h2>
            <p className="text-sm text-gray-600">Students with outstanding fee payments</p>
          </div>
          <div className="p-4">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Class
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total Fee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Paid
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Pending
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Due Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredFees.map((fee) => (
                    <tr key={fee.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="font-medium">{fee.studentName}</div>
                          <div className="text-sm text-gray-500">{fee.studentId}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{fee.className}</td>
                      <td className="px-6 py-4 whitespace-nowrap">₹{fee.totalFeeAmount.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-green-600">
                        ₹{fee.paidAmount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-red-600">
                        ₹{fee.pendingAmount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div>{new Date(fee.dueDate).toLocaleDateString()}</div>
                          {fee.daysPastDue > 0 && (
                            <div className="text-xs text-red-500">{fee.daysPastDue} days overdue</div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(fee.status)}
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(fee.status)}`}>
                            {fee.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedStudent(fee);
                              setIsViewDialogOpen(true);
                            }}
                            className="p-2 text-gray-500 hover:text-blue-600"
                          >
                            <FaEye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedStudent(fee);
                              setIsReminderDialogOpen(true);
                            }}
                            className="p-2 text-gray-500 hover:text-green-600"
                          >
                            <FaPaperPlane className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedStudent(fee);
                              setIsPaymentDialogOpen(true);
                            }}
                            className="p-2 text-gray-500 hover:text-purple-600"
                          >
                            <FaCreditCard className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* View Details Dialog */}
        {isViewDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-4 border-b">
                <h3 className="text-lg font-semibold">Fee Details</h3>
                <p className="text-sm text-gray-600">Complete fee breakdown and payment history</p>
              </div>
              {selectedStudent && (
                <div className="p-6 space-y-4">
                  {/* Student Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Student</label>
                      <p className="font-medium">{selectedStudent.studentName}</p>
                      <p className="text-sm text-gray-500">{selectedStudent.studentId}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Class</label>
                      <p className="font-medium">{selectedStudent.className}</p>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Parent Contact</label>
                      <div className="flex items-center gap-2">
                        <FaPhone className="h-4 w-4" />
                        <span>{selectedStudent.parentContact}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Parent Email</label>
                      <div className="flex items-center gap-2">
                        <FaEnvelope className="h-4 w-4" />
                        <span>{selectedStudent.parentEmail}</span>
                      </div>
                    </div>
                  </div>

                  {/* Fee Summary */}
                  <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Total Fee</label>
                      <p className="text-lg font-bold">₹{selectedStudent.totalFeeAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Paid Amount</label>
                      <p className="text-lg font-bold text-green-600">
                        ₹{selectedStudent.paidAmount.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Pending Amount</label>
                      <p className="text-lg font-bold text-red-600">
                        ₹{selectedStudent.pendingAmount.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Fee Breakdown */}
                  <div>
                    <label className="text-sm font-medium text-gray-500 mb-2 block">Fee Breakdown</label>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Fee Type
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Amount
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {selectedStudent.feeBreakdown.map((item, index) => (
                            <tr key={index}>
                              <td className="px-6 py-4 whitespace-nowrap">{item.feeType}</td>
                              <td className="px-6 py-4 whitespace-nowrap">₹{item.amount.toLocaleString()}</td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(item.status)}`}>
                                  {item.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Due Date Info */}
                  <div className="flex items-center gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Due Date</label>
                      <div className="flex items-center gap-2">
                        <FaCalendarAlt className="h-4 w-4" />
                        <span>{new Date(selectedStudent.dueDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    {selectedStudent.daysPastDue > 0 && (
                      <div>
                        <label className="text-sm font-medium text-red-500">Days Overdue</label>
                        <p className="font-bold text-red-600">{selectedStudent.daysPastDue} days</p>
                      </div>
                    )}
                  </div>

                  {selectedStudent.lastReminderSent && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Last Reminder Sent</label>
                      <p>{new Date(selectedStudent.lastReminderSent).toLocaleDateString()}</p>
                    </div>
                  )}
                </div>
              )}
              <div className="p-4 border-t flex justify-end">
                <button
                  onClick={() => setIsViewDialogOpen(false)}
                  className="px-4 py-2 border rounded-md"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Send Reminder Dialog */}
        {isReminderDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-lg w-full">
              <div className="p-4 border-b">
                <h3 className="text-lg font-semibold">Send Payment Reminder</h3>
                <p className="text-sm text-gray-600">Send a reminder to the student's parents</p>
              </div>
              <div className="p-4 space-y-4">
                <div className="space-y-2">
                  <label htmlFor="sendVia" className="block text-sm font-medium">
                    Send Via
                  </label>
                  <select
                    value={reminderData.sendVia}
                    onChange={(e) => setReminderData({ ...reminderData, sendVia: e.target.value })}
                    className="w-full border rounded-md py-2 px-3"
                  >
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="both">Both Email & SMS</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={reminderData.message}
                    onChange={(e) => setReminderData({ ...reminderData, message: e.target.value })}
                    placeholder="Enter reminder message..."
                    rows={4}
                    className="w-full border rounded-md py-2 px-3"
                  />
                </div>

                {selectedStudent && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm">
                      <span className="font-medium">Student:</span> {selectedStudent.studentName}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Pending Amount:</span> ₹
                      {selectedStudent.pendingAmount.toLocaleString()}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Days Overdue:</span> {selectedStudent.daysPastDue} days
                    </p>
                  </div>
                )}
              </div>
              <div className="p-4 border-t flex justify-end gap-2">
                <button
                  onClick={() => setIsReminderDialogOpen(false)}
                  className="px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendReminder}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Send Reminder
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Record Payment Dialog */}
        {isPaymentDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-lg w-full">
              <div className="p-4 border-b">
                <h3 className="text-lg font-semibold">Record Partial Payment</h3>
                <p className="text-sm text-gray-600">Record a partial payment for pending fees</p>
              </div>
              <div className="p-4 space-y-4">
                <div className="space-y-2">
                  <label htmlFor="amount" className="block text-sm font-medium">
                    Payment Amount (₹)
                  </label>
                  <input
                    id="amount"
                    type="number"
                    value={paymentData.amount}
                    onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                    placeholder="Enter amount"
                    className="w-full border rounded-md py-2 px-3"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="paymentMethod" className="block text-sm font-medium">
                    Payment Method
                  </label>
                  <select
                    value={paymentData.paymentMethod}
                    onChange={(e) => setPaymentData({ ...paymentData, paymentMethod: e.target.value })}
                    className="w-full border rounded-md py-2 px-3"
                  >
                    <option value="">Select method</option>
                    <option value="cash">Cash</option>
                    <option value="card">Card</option>
                    <option value="upi">UPI</option>
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="cheque">Cheque</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="notes" className="block text-sm font-medium">
                    Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    value={paymentData.notes}
                    onChange={(e) => setPaymentData({ ...paymentData, notes: e.target.value })}
                    placeholder="Add payment notes..."
                    rows={3}
                    className="w-full border rounded-md py-2 px-3"
                  />
                </div>

                {selectedStudent && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm">
                      <span className="font-medium">Student:</span> {selectedStudent.studentName}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Current Pending:</span> ₹
                      {selectedStudent.pendingAmount.toLocaleString()}
                    </p>
                    {paymentData.amount && (
                      <p className="text-sm">
                        <span className="font-medium">After Payment:</span> ₹
                        {(selectedStudent.pendingAmount - Number(paymentData.amount)).toLocaleString()}
                      </p>
                    )}
                  </div>
                )}
              </div>
              <div className="p-4 border-t flex justify-end gap-2">
                <button
                  onClick={() => setIsPaymentDialogOpen(false)}
                  className="px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRecordPayment}
                  disabled={!paymentData.amount || !paymentData.paymentMethod}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
                >
                  Record Payment
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default PendingFees;