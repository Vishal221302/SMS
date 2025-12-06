import { useState } from "react";
import { FaPlus, FaSearch, FaReceipt, FaCreditCard, FaMoneyBillWave, FaMobileAlt, FaEye, FaTimes } from "react-icons/fa";
import { DashboardLayout } from "./DashboardLayout";

const PaymentRecording = () => {
  const mockPayments = [
    {
      id: "1",
      studentId: "STU001",
      studentName: "Rahul Sharma",
      className: "Class 5-A",
      amount: 15000,
      paymentMethod: "upi",
      paymentDate: "2024-01-15",
      academicYear: "2024-25",
      feeType: ["Tuition Fee", "Exam Fee"],
      transactionId: "UPI123456789",
      status: "completed",
      notes: "First installment payment",
      receivedBy: "Admin User",
    },
    {
      id: "2",
      studentId: "STU002",
      studentName: "Priya Patel",
      className: "Class 3-B",
      amount: 8000,
      paymentMethod: "cash",
      paymentDate: "2024-01-14",
      academicYear: "2024-25",
      feeType: ["Admission Fee", "Library Fee"],
      status: "completed",
      notes: "Cash payment received",
      receivedBy: "Admin User",
    },
    {
      id: "3",
      studentId: "STU003",
      studentName: "Amit Kumar",
      className: "Class 1-A",
      amount: 12000,
      paymentMethod: "cheque",
      paymentDate: "2024-01-13",
      academicYear: "2024-25",
      feeType: ["Tuition Fee"],
      chequeNumber: "123456",
      bankName: "SBI Bank",
      status: "pending",
      notes: "Cheque under clearance",
      receivedBy: "Admin User",
    },
  ];

  const feeTypes = [
    "Tuition Fee",
    "Admission Fee",
    "Exam Fee",
    "Library Fee",
    "Sports Fee",
    "Lab Fee",
    "Transport Fee",
    "Miscellaneous",
  ];

  const mockStudents = [
    { id: "STU001", name: "Rahul Sharma", className: "Class 5-A" },
    { id: "STU002", name: "Priya Patel", className: "Class 3-B" },
    { id: "STU003", name: "Amit Kumar", className: "Class 1-A" },
    { id: "STU004", name: "Sneha Singh", className: "Class 2-A" },
  ];

  const [payments, setPayments] = useState(mockPayments);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [formData, setFormData] = useState({
    studentId: "",
    amount: "",
    paymentMethod: "",
    paymentDate: new Date().toISOString().split("T")[0],
    academicYear: "2024-25",
    feeType: [],
    transactionId: "",
    chequeNumber: "",
    bankName: "",
    notes: "",
  });

  const resetForm = () => {
    setFormData({
      studentId: "",
      amount: "",
      paymentMethod: "",
      paymentDate: new Date().toISOString().split("T")[0],
      academicYear: "2024-25",
      feeType: [],
      transactionId: "",
      chequeNumber: "",
      bankName: "",
      notes: "",
    });
  };

  const handleAddPayment = () => {
    const selectedStudent = mockStudents.find((s) => s.id === formData.studentId);
    if (!selectedStudent) return;

    const newPayment = {
      id: Date.now().toString(),
      studentId: formData.studentId,
      studentName: selectedStudent.name,
      className: selectedStudent.className,
      amount: Number(formData.amount),
      paymentMethod: formData.paymentMethod,
      paymentDate: formData.paymentDate,
      academicYear: formData.academicYear,
      feeType: formData.feeType,
      transactionId: formData.transactionId || undefined,
      chequeNumber: formData.chequeNumber || undefined,
      bankName: formData.bankName || undefined,
      status: formData.paymentMethod === "cheque" ? "pending" : "completed",
      notes: formData.notes || undefined,
      receivedBy: "Admin User",
    };

    setPayments([newPayment, ...payments]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleFeeTypeChange = (feeType, checked) => {
    if (checked) {
      setFormData({ ...formData, feeType: [...formData.feeType, feeType] });
    } else {
      setFormData({ ...formData, feeType: formData.feeType.filter((type) => type !== feeType) });
    }
  };

  const getPaymentMethodIcon = (method) => {
    switch (method) {
      case "cash":
        return <FaMoneyBillWave className="h-4 w-4" />;
      case "card":
        return <FaCreditCard className="h-4 w-4" />;
      case "upi":
        return <FaMobileAlt className="h-4 w-4" />;
      default:
        return <FaReceipt className="h-4 w-4" />;
    }
  };

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (payment.transactionId && payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === "all" || payment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPayments = payments.length;
  const totalAmount = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const completedPayments = payments.filter((p) => p.status === "completed").length;
  const pendingPayments = payments.filter((p) => p.status === "pending").length;

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Payment Recording</h1>
            <p className="text-gray-600">Record and manage fee payments from students</p>
          </div>
          <button
            onClick={() => setIsAddDialogOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <FaPlus className="h-4 w-4" />
            Record Payment
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Total Payments</h3>
              <FaReceipt className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">{totalPayments}</div>
              <p className="text-xs text-gray-500">All time</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Total Amount</h3>
              <FaMoneyBillWave className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">₹{totalAmount.toLocaleString()}</div>
              <p className="text-xs text-gray-500">Collected</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Completed</h3>
              <FaCreditCard className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{completedPayments}</div>
              <p className="text-xs text-gray-500">Successful payments</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Pending</h3>
              <FaMobileAlt className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">{pendingPayments}</div>
              <p className="text-xs text-gray-500">Under processing</p>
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
                placeholder="Search by student name, class, or transaction ID..."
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
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        {/* Payments Table */}
        <div className="border rounded-lg shadow-sm">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Payment Records</h2>
            <p className="text-sm text-gray-600">View and manage all fee payment records</p>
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
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Method
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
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
                  {filteredPayments.map((payment) => (
                    <tr key={payment.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="font-medium">{payment.studentName}</div>
                          <div className="text-sm text-gray-500">{payment.studentId}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{payment.className}</td>
                      <td className="px-6 py-4 whitespace-nowrap font-medium">
                        ₹{payment.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {getPaymentMethodIcon(payment.paymentMethod)}
                          <span className="capitalize">{payment.paymentMethod.replace("_", " ")}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {new Date(payment.paymentDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadgeClass(payment.status)}`}>
                          {payment.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => {
                            setSelectedPayment(payment);
                            setIsViewDialogOpen(true);
                          }}
                          className="p-2 text-gray-500 hover:text-blue-600"
                        >
                          <FaEye className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Add Payment Dialog */}
        {isAddDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-4 border-b">
                <h3 className="text-lg font-semibold">Record New Payment</h3>
                <p className="text-sm text-gray-600">Enter payment details to record a new fee payment</p>
              </div>
              <div className="p-4 grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="student" className="block text-sm font-medium">
                      Student
                    </label>
                    <select
                      value={formData.studentId}
                      onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                      className="w-full border rounded-md py-2 px-3"
                    >
                      <option value="">Select student</option>
                      {mockStudents.map((student) => (
                        <option key={student.id} value={student.id}>
                          {student.name} - {student.className}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="amount" className="block text-sm font-medium">
                      Amount (₹)
                    </label>
                    <input
                      id="amount"
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="Enter amount"
                      className="w-full border rounded-md py-2 px-3"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="paymentMethod" className="block text-sm font-medium">
                      Payment Method
                    </label>
                    <select
                      value={formData.paymentMethod}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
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
                    <label htmlFor="paymentDate" className="block text-sm font-medium">
                      Payment Date
                    </label>
                    <input
                      id="paymentDate"
                      type="date"
                      value={formData.paymentDate}
                      onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
                      className="w-full border rounded-md py-2 px-3"
                    />
                  </div>
                </div>

                {/* Payment Method Specific Fields */}
                {(formData.paymentMethod === "upi" || formData.paymentMethod === "bank_transfer") && (
                  <div className="space-y-2">
                    <label htmlFor="transactionId" className="block text-sm font-medium">
                      Transaction ID
                    </label>
                    <input
                      id="transactionId"
                      type="text"
                      value={formData.transactionId}
                      onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                      placeholder="Enter transaction ID"
                      className="w-full border rounded-md py-2 px-3"
                    />
                  </div>
                )}

                {formData.paymentMethod === "cheque" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="chequeNumber" className="block text-sm font-medium">
                        Cheque Number
                      </label>
                      <input
                        id="chequeNumber"
                        type="text"
                        value={formData.chequeNumber}
                        onChange={(e) => setFormData({ ...formData, chequeNumber: e.target.value })}
                        placeholder="Enter cheque number"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="bankName" className="block text-sm font-medium">
                        Bank Name
                      </label>
                      <input
                        id="bankName"
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                        placeholder="Enter bank name"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-sm font-medium">Fee Types</label>
                  <div className="grid grid-cols-2 gap-2">
                    {feeTypes.map((type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={type}
                          checked={formData.feeType.includes(type)}
                          onChange={(e) => handleFeeTypeChange(type, e.target.checked)}
                          className="rounded border-gray-300"
                        />
                        <label htmlFor={type} className="text-sm">
                          {type}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="notes" className="block text-sm font-medium">
                    Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Add any additional notes..."
                    rows={3}
                    className="w-full border rounded-md py-2 px-3"
                  />
                </div>
              </div>
              <div className="p-4 border-t flex justify-end gap-2">
                <button
                  onClick={() => setIsAddDialogOpen(false)}
                  className="px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddPayment}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Record Payment
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View Payment Dialog */}
        {isViewDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-lg w-full">
              <div className="p-4 border-b">
                <h3 className="text-lg font-semibold">Payment Details</h3>
                <p className="text-sm text-gray-600">Complete payment information</p>
              </div>
              {selectedPayment && (
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Student</label>
                      <p className="font-medium">{selectedPayment.studentName}</p>
                      <p className="text-sm text-gray-500">{selectedPayment.studentId}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Class</label>
                      <p className="font-medium">{selectedPayment.className}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Amount</label>
                      <p className="font-medium text-lg">₹{selectedPayment.amount.toLocaleString()}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Status</label>
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadgeClass(selectedPayment.status)}`}>
                        {selectedPayment.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Payment Method</label>
                      <div className="flex items-center gap-2">
                        {getPaymentMethodIcon(selectedPayment.paymentMethod)}
                        <span className="capitalize">{selectedPayment.paymentMethod.replace("_", " ")}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Date</label>
                      <p className="font-medium">{new Date(selectedPayment.paymentDate).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {selectedPayment.transactionId && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Transaction ID</label>
                      <p className="font-medium">{selectedPayment.transactionId}</p>
                    </div>
                  )}

                  {selectedPayment.chequeNumber && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Cheque Number</label>
                        <p className="font-medium">{selectedPayment.chequeNumber}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Bank</label>
                        <p className="font-medium">{selectedPayment.bankName}</p>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-sm font-medium text-gray-500">Fee Types</label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedPayment.feeType.map((type) => (
                        <span
                          key={type}
                          className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedPayment.notes && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Notes</label>
                      <p className="text-sm">{selectedPayment.notes}</p>
                    </div>
                  )}

                  <div>
                    <label className="text-sm font-medium text-gray-500">Received By</label>
                    <p className="font-medium">{selectedPayment.receivedBy}</p>
                  </div>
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
      </div>
    </DashboardLayout>
  );
};

export default PaymentRecording;