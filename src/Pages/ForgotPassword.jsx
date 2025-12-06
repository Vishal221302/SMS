"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { FaGraduationCap, FaEnvelope, FaShieldAlt, FaCheckCircle, FaArrowLeft } from "react-icons/fa"

export default function ForgotPassword() {
  const [userType, setUserType] = useState("")
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")
  const router = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (!userType) {
      setError("Please select user type")
      setIsLoading(false)
      return
    }

    if (!email) {
      setError("Please enter your email address")
      setIsLoading(false)
      return
    }

    // Simulate password reset email sending
    setTimeout(() => {
      setIsSuccess(true)
      setIsLoading(false)
    }, 2000)
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4">
              <FaCheckCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Check Your Email</h1>
            <p className="text-gray-600">Password reset instructions sent</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-center space-y-4">
              <p className="text-gray-700">
                We've sent password reset instructions to <strong>{email}</strong>
              </p>
              <p className="text-sm text-gray-600">
                Please check your email and follow the instructions to reset your password. The link will expire in 24
                hours.
              </p>
              <div className="space-y-2 pt-4">
                <button
                  onClick={() => router.push("/login")}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Back to Login
                </button>
                <button
                  onClick={() => {
                    setIsSuccess(false)
                    setEmail("")
                    setUserType("")
                  }}
                  className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Send Another Email
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* School Logo/Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <FaGraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
          <p className="text-gray-600">Enter your details to reset your password</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold">Forgot Password</h2>
            <p className="text-gray-600">We'll send you instructions to reset your password</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4">
                <p>{error}</p>
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="userType" className="block text-sm font-medium text-gray-700">
                User Type
              </label>
              <select
                id="userType"
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select user type</option>
                <option value="admin">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="h-4 w-4" />
                    Admin/Principal
                  </div>
                </option>
                <option value="student">
                  <div className="flex items-center gap-2">
                    <FaGraduationCap className="h-4 w-4" />
                    Student
                  </div>
                </option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  placeholder={
                    userType === "student"
                      ? "Enter your registered email"
                      : userType === "admin"
                        ? "Enter your admin email"
                        : "Enter your email address"
                  }
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading || !userType}
            >
              {isLoading ? "Sending..." : "Send Reset Instructions"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => router("/")}
              className="text-blue-600 hover:text-blue-800 flex items-center justify-center mx-auto"
            >
              <FaArrowLeft className="w-4 h-4 mr-1" />
              Back to Login
            </button>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-500">
          <p>© 2024 School Management System. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}