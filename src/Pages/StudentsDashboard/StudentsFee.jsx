"use client"

import { useState, useEffect } from "react"
import { FaCreditCard, FaCalendarAlt, FaExclamationTriangle, FaCheckCircle, FaReceipt } from "react-icons/fa"
import StudentLayout from "./StudentsLayout"

export default function StudentFees() {
  const [feesData, setFeesData] = useState(null)

  useEffect(() => {
    // Simulate fetching fees data
    const mockData = {
      summary: {
        totalFee: 25000,
        paidAmount: 20000,
        pendingAmount: 5000,
        dueDate: "2024-02-15",
        status: "partial",
      },
      feeStructure: [
        { category: "Tuition Fee", amount: 15000, paid: 15000, status: "paid" },
        { category: "Lab Fee", amount: 3000, paid: 3000, status: "paid" },
        { category: "Library Fee", amount: 1000, paid: 1000, status: "paid" },
        { category: "Sports Fee", amount: 2000, paid: 1000, status: "partial" },
        { category: "Development Fee", amount: 4000, paid: 0, status: "pending" },
      ],
      paymentHistory: [
        {
          id: 1,
          date: "2024-01-15",
          amount: 15000,
          category: "Tuition Fee",
          method: "Online",
          receiptNo: "RCP001",
          status: "completed",
        },
        {
          id: 2,
          date: "2024-01-10",
          amount: 4000,
          category: "Lab Fee + Library Fee",
          method: "Bank Transfer",
          receiptNo: "RCP002",
          status: "completed",
        },
        {
          id: 3,
          date: "2024-01-05",
          amount: 1000,
          category: "Sports Fee (Partial)",
          method: "Cash",
          receiptNo: "RCP003",
          status: "completed",
        },
      ],
    }
    setFeesData(mockData)
  }, [])

  // Basic component replacements
  const Card = ({ children, className = "", borderLeft = false }) => (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden ${borderLeft ? 'border-l-4 border-l-blue-600' : ''} ${className}`}>
      {children}
    </div>
  )

  const CardHeader = ({ children }) => (
    <div className="border-b border-gray-200 px-6 py-4">
      {children}
    </div>
  )

  const CardTitle = ({ children }) => (
    <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
      {children}
    </h3>
  )

  const CardDescription = ({ children }) => (
    <p className="text-sm text-gray-500 mt-1">
      {children}
    </p>
  )

  const CardContent = ({ children }) => (
    <div className="p-6">
      {children}
    </div>
  )

  const Badge = ({ children, variant = "default" }) => {
    const variants = {
      default: "bg-blue-100 text-blue-800",
      secondary: "bg-purple-100 text-purple-800",
      destructive: "bg-red-100 text-red-800",
      outline: "bg-white border border-gray-300 text-gray-800"
    }
    
    return (
      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${variants[variant] || variants.default}`}>
        {children}
      </span>
    )
  }

  const Button = ({ children, variant = "default", size = "default", className = "", ...props }) => {
    const variants = {
      default: "bg-blue-600 hover:bg-blue-700 text-white",
      outline: "bg-white border border-gray-300 hover:bg-gray-50 text-gray-700",
      destructive: "bg-red-600 hover:bg-red-700 text-white",
      orange: "bg-orange-600 hover:bg-orange-700 text-white"
    }
    
    const sizes = {
      default: "px-4 py-2 text-sm",
      sm: "px-3 py-1 text-xs"
    }
    
    return (
      <button
        className={`rounded-md font-medium transition-colors ${variants[variant] || variants.default} ${sizes[size] || sizes.default} ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "paid":
        return "default"
      case "partial":
        return "secondary"
      case "pending":
        return "destructive"
      default:
        return "outline"
    }
  }

  if (!feesData) {
    return (<StudentLayout>
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your fee information...</p>
        </div>
        </div>
        </StudentLayout>
    )
  }

  return (<StudentLayout>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Fee Status</h1>
          <p className="text-gray-600">Track your fee payments and dues</p>
        </div>
        <div className="flex items-center gap-2">
          <FaCreditCard className="h-5 w-5 text-blue-600" />
          <span className="text-sm text-gray-600">Academic Year 2023-24</span>
        </div>
      </div>

      {/* Fee Summary */}
      <Card borderLeft>
        <CardHeader>
          <CardTitle>
            <FaCreditCard className="h-5 w-5" />
            Fee Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-sm text-gray-600">Total Fee</p>
              <p className="text-2xl font-bold text-gray-900">₹{feesData.summary.totalFee.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Paid Amount</p>
              <p className="text-2xl font-bold text-green-600">₹{feesData.summary.paidAmount.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Pending Amount</p>
              <p className="text-2xl font-bold text-red-600">₹{feesData.summary.pendingAmount.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Due Date</p>
              <p className="text-lg font-bold text-orange-600">
                {new Date(feesData.summary.dueDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          {feesData.summary.pendingAmount > 0 && (
            <div className="mt-6 p-4 bg-orange-50 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FaExclamationTriangle className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="font-medium text-orange-900">Payment Due</p>
                  <p className="text-sm text-orange-700">
                    Please pay ₹{feesData.summary.pendingAmount.toLocaleString()} by{" "}
                    {new Date(feesData.summary.dueDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <Button variant="orange">Pay Now</Button>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fee Structure */}
        <Card>
          <CardHeader>
            <CardTitle>Fee Structure</CardTitle>
            <CardDescription>Breakdown of your academic fees</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {feesData.feeStructure.map((fee, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{fee.category}</p>
                    <p className="text-sm text-gray-600">
                      Paid: ₹{fee.paid.toLocaleString()} / ₹{fee.amount.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge variant={getStatusColor(fee.status)} className="mb-2">
                      {fee.status}
                    </Badge>
                    <p className="text-sm text-gray-600">
                      {fee.status === "pending"
                        ? `₹${fee.amount.toLocaleString()} due`
                        : fee.status === "partial"
                          ? `₹${(fee.amount - fee.paid).toLocaleString()} pending`
                          : "Completed"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment History */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>Your recent fee payments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {feesData.paymentHistory.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <FaCheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">{payment.category}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FaCalendarAlt className="h-3 w-3" />
                        <span>{new Date(payment.date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{payment.method}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">₹{payment.amount.toLocaleString()}</p>
                    <Button variant="outline" size="sm" className="mt-1 bg-transparent">
                      <FaReceipt className="h-3 w-3 mr-1" />
                      Receipt
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      </div>
      </StudentLayout>
  )
}