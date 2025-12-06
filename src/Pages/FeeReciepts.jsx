import { useState } from "react";
import { FaReceipt, FaDownload, FaPrint, FaEye, FaSearch, FaFileAlt, FaCalendarAlt, FaMoneyBillWave, FaCheckCircle } from "react-icons/fa";
import { DashboardLayout } from "./DashboardLayout";

const ReceiptGeneration = () => {
  const mockReceipts = [
    {
      id: "1",
      receiptNumber: "RCP-2024-001",
      studentId: "STU001",
      studentName: "Rahul Sharma",
      className: "Class 5-A",
      paymentId: "PAY001",
      amount: 15000,
      paymentMethod: "UPI",
      paymentDate: "2024-01-15",
      academicYear: "2024-25",
      feeType: ["Tuition Fee", "Exam Fee"],
      transactionId: "UPI123456789",
      generatedDate: "2024-01-15",
      generatedBy: "Admin User",
      status: "generated",
    },
    {
      id: "2",
      receiptNumber: "RCP-2024-002",
      studentId: "STU002",
      studentName: "Priya Patel",
      className: "Class 3-B",
      paymentId: "PAY002",
      amount: 8000,
      paymentMethod: "Cash",
      paymentDate: "2024-01-14",
      academicYear: "2024-25",
      feeType: ["Admission Fee", "Library Fee"],
      generatedDate: "2024-01-14",
      generatedBy: "Admin User",
      status: "printed",
    },
  ];

  const mockPayments = [
    {
      id: "PAY003",
      studentId: "STU003",
      studentName: "Amit Kumar",
      className: "Class 1-A",
      amount: 12000,
      paymentMethod: "Card",
      paymentDate: "2024-01-16",
      feeType: ["Tuition Fee", "Sports Fee"],
      transactionId: "CARD789123",
      status: "completed",
    },
    {
      id: "PAY004",
      studentId: "STU004",
      studentName: "Sneha Singh",
      className: "Class 2-A",
      amount: 9500,
      paymentMethod: "Bank Transfer",
      paymentDate: "2024-01-17",
      feeType: ["Admission Fee", "Lab Fee"],
      transactionId: "TXN456789",
      status: "completed",
    },
  ];

  const [receipts, setReceipts] = useState(mockReceipts);
  const [isGenerateDialogOpen, setIsGenerateDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedPayment, setSelectedPayment] = useState("");

  const handleGenerateReceipt = () => {
    const payment = mockPayments.find((p) => p.id === selectedPayment);
    if (!payment) return;

    const receiptNumber = `RCP-2024-${String(receipts.length + 3).padStart(3, "0")}`;

    const newReceipt = {
      id: Date.now().toString(),
      receiptNumber,
      studentId: payment.studentId,
      studentName: payment.studentName,
      className: payment.className,
      paymentId: payment.id,
      amount: payment.amount,
      paymentMethod: payment.paymentMethod,
      paymentDate: payment.paymentDate,
      academicYear: "2024-25",
      feeType: payment.feeType,
      transactionId: payment.transactionId,
      generatedDate: new Date().toISOString().split("T")[0],
      generatedBy: "Admin User",
      status: "generated",
    };

    setReceipts([newReceipt, ...receipts]);
    setIsGenerateDialogOpen(false);
    setSelectedPayment("");
  };

  const handleDownloadReceipt = (receipt) => {
    console.log("Downloading receipt:", receipt.receiptNumber);
    alert(`Receipt ${receipt.receiptNumber} downloaded successfully!`);
  };

  const handlePrintReceipt = (receipt) => {
    console.log("Printing receipt:", receipt.receiptNumber);
    setReceipts(receipts.map((r) => (r.id === receipt.id ? { ...r, status: "printed" } : r)));
    alert(`Receipt ${receipt.receiptNumber} sent to printer!`);
  };

  const filteredReceipts = receipts.filter((receipt) => {
    const matchesSearch =
      receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      receipt.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      receipt.className.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || receipt.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalReceipts = receipts.length;
  const totalAmount = receipts.reduce((sum, receipt) => sum + receipt.amount, 0);
  const generatedToday = receipts.filter(
    (r) => r.generatedDate === new Date().toISOString().split("T")[0]
  ).length;

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "generated":
        return "bg-gray-100 text-gray-800";
      case "printed":
        return "bg-blue-100 text-blue-800";
      case "sent":
        return "bg-green-100 text-green-800";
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
            <h1 className="text-2xl font-bold text-gray-900">Fee Receipts</h1>
            <p className="text-gray-600">Generate and manage fee payment receipts</p>
          </div>
          <button
            onClick={() => setIsGenerateDialogOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <FaReceipt className="h-4 w-4" />
            Generate Receipt
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Total Receipts</h3>
              <FaFileAlt className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">{totalReceipts}</div>
              <p className="text-xs text-gray-500">All time</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Total Value</h3>
              <FaMoneyBillWave className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">₹{totalAmount.toLocaleString()}</div>
              <p className="text-xs text-gray-500">Receipt value</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Generated Today</h3>
              <FaCalendarAlt className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{generatedToday}</div>
              <p className="text-xs text-gray-500">New receipts</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Pending Payments</h3>
              <FaCheckCircle className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">{mockPayments.length}</div>
              <p className="text-xs text-gray-500">Need receipts</p>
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
                placeholder="Search by receipt number, student name, or class..."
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
            <option value="generated">Generated</option>
            <option value="printed">Printed</option>
            <option value="sent">Sent</option>
          </select>
        </div>

        {/* Receipts Table */}
        <div className="border rounded-lg shadow-sm">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Receipt Records</h2>
            <p className="text-sm text-gray-600">View and manage all generated receipts</p>
          </div>
          <div className="p-4">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Receipt No.
                    </th>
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
                  {filteredReceipts.map((receipt) => (
                    <tr key={receipt.id}>
                      <td className="px-6 py-4 whitespace-nowrap font-medium">{receipt.receiptNumber}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="font-medium">{receipt.studentName}</div>
                          <div className="text-sm text-gray-500">{receipt.studentId}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{receipt.className}</td>
                      <td className="px-6 py-4 whitespace-nowrap font-medium">
                        ₹{receipt.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {new Date(receipt.generatedDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadgeClass(receipt.status)}`}>
                          {receipt.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedReceipt(receipt);
                              setIsViewDialogOpen(true);
                            }}
                            className="p-2 text-gray-500 hover:text-blue-600"
                          >
                            <FaEye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDownloadReceipt(receipt)}
                            className="p-2 text-gray-500 hover:text-green-600"
                          >
                            <FaDownload className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handlePrintReceipt(receipt)}
                            className="p-2 text-gray-500 hover:text-purple-600"
                          >
                            <FaPrint className="h-4 w-4" />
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

        {/* Generate Receipt Dialog */}
        {isGenerateDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-lg w-full">
              <div className="p-4 border-b">
                <h3 className="text-lg font-semibold">Generate Receipt</h3>
                <p className="text-sm text-gray-600">Select a completed payment to generate receipt</p>
              </div>
              <div className="p-4 space-y-4">
                <div className="space-y-2">
                  <label htmlFor="payment" className="block text-sm font-medium">
                    Select Payment
                  </label>
                  <select
                    value={selectedPayment}
                    onChange={(e) => setSelectedPayment(e.target.value)}
                    className="w-full border rounded-md py-2 px-3"
                  >
                    <option value="">Choose a payment</option>
                    {mockPayments.map((payment) => (
                      <option key={payment.id} value={payment.id}>
                        {payment.studentName} - {payment.className} (₹{payment.amount.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>

                {selectedPayment && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Payment Details</h4>
                    {(() => {
                      const payment = mockPayments.find((p) => p.id === selectedPayment);
                      return payment ? (
                        <div className="space-y-1 text-sm">
                          <p>
                            <span className="font-medium">Student:</span> {payment.studentName}
                          </p>
                          <p>
                            <span className="font-medium">Class:</span> {payment.className}
                          </p>
                          <p>
                            <span className="font-medium">Amount:</span> ₹{payment.amount.toLocaleString()}
                          </p>
                          <p>
                            <span className="font-medium">Method:</span> {payment.paymentMethod}
                          </p>
                          <p>
                            <span className="font-medium">Date:</span>{" "}
                            {new Date(payment.paymentDate).toLocaleDateString()}
                          </p>
                          <p>
                            <span className="font-medium">Fee Types:</span> {payment.feeType.join(", ")}
                          </p>
                        </div>
                      ) : null;
                    })()}
                  </div>
                )}
              </div>
              <div className="p-4 border-t flex justify-end gap-2">
                <button
                  onClick={() => setIsGenerateDialogOpen(false)}
                  className="px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleGenerateReceipt}
                  disabled={!selectedPayment}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
                >
                  Generate Receipt
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View Receipt Dialog */}
        {isViewDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-4 border-b">
                <h3 className="text-lg font-semibold">Receipt Preview</h3>
                <p className="text-sm text-gray-600">Fee payment receipt details</p>
              </div>
              {selectedReceipt && (
                <div className="p-6 space-y-6">
                  {/* Receipt Header */}
                  <div className="text-center border-b pb-4">
                    <h2 className="text-2xl font-bold text-blue-600">EduManage School</h2>
                    <p className="text-gray-600">123 Education Street, Learning City - 123456</p>
                    <p className="text-gray-600">Phone: +91 98765 43210 | Email: info@edumanage.com</p>
                  </div>

                  {/* Receipt Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-bold text-lg mb-2">RECEIPT</h3>
                      <p>
                        <span className="font-medium">Receipt No:</span> {selectedReceipt.receiptNumber}
                      </p>
                      <p>
                        <span className="font-medium">Date:</span>{" "}
                        {new Date(selectedReceipt.generatedDate).toLocaleDateString()}
                      </p>
                      <p>
                        <span className="font-medium">Academic Year:</span> {selectedReceipt.academicYear}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadgeClass(selectedReceipt.status)}`}>
                        {selectedReceipt.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Student Info */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Student Information</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p>
                          <span className="font-medium">Name:</span> {selectedReceipt.studentName}
                        </p>
                        <p>
                          <span className="font-medium">Student ID:</span> {selectedReceipt.studentId}
                        </p>
                      </div>
                      <div>
                        <p>
                          <span className="font-medium">Class:</span> {selectedReceipt.className}
                        </p>
                        <p>
                          <span className="font-medium">Academic Year:</span> {selectedReceipt.academicYear}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div>
                    <h4 className="font-medium mb-2">Payment Details</h4>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Fee Type
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Amount
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {selectedReceipt.feeType.map((type, index) => (
                            <tr key={index}>
                              <td className="px-6 py-4 whitespace-nowrap">{type}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-right">
                                ₹{(selectedReceipt.amount / selectedReceipt.feeType.length).toLocaleString()}
                              </td>
                            </tr>
                          ))}
                          <tr className="font-medium">
                            <td className="px-6 py-4 whitespace-nowrap">Total Amount</td>
                            <td className="px-6 py-4 whitespace-nowrap text-right">
                              ₹{selectedReceipt.amount.toLocaleString()}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p>
                        <span className="font-medium">Payment Method:</span> {selectedReceipt.paymentMethod}
                      </p>
                      <p>
                        <span className="font-medium">Payment Date:</span>{" "}
                        {new Date(selectedReceipt.paymentDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      {selectedReceipt.transactionId && (
                        <p>
                          <span className="font-medium">Transaction ID:</span> {selectedReceipt.transactionId}
                        </p>
                      )}
                      <p>
                        <span className="font-medium">Generated By:</span> {selectedReceipt.generatedBy}
                      </p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="text-center text-sm text-gray-500 border-t pt-4">
                    <p>This is a computer generated receipt and does not require signature.</p>
                    <p>Thank you for your payment!</p>
                  </div>
                </div>
              )}
              <div className="p-4 border-t flex justify-end gap-2">
                <button
                  onClick={() => setIsViewDialogOpen(false)}
                  className="px-4 py-2 border rounded-md"
                >
                  Close
                </button>
                {selectedReceipt && (
                  <>
                    <button
                      onClick={() => handleDownloadReceipt(selectedReceipt)}
                      className="px-4 py-2 border rounded-md flex items-center gap-2"
                    >
                      <FaDownload className="h-4 w-4" />
                      Download
                    </button>
                    <button
                      onClick={() => handlePrintReceipt(selectedReceipt)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
                    >
                      <FaPrint className="h-4 w-4" />
                      Print
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ReceiptGeneration;