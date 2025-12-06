
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { FaGraduationCap, FaUser, FaLock, FaShieldAlt, FaEye, FaEyeSlash } from "react-icons/fa"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [userType, setUserType] = useState("")
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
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

    // Simulate authentication
    setTimeout(() => {
      if (formData.username && formData.password) {
        if (userType === "admin") {
          // Store admin session
          localStorage.setItem(
            "adminAuth",
            JSON.stringify({
              userId: formData.username,
              name: "Principal John Smith",
              role: "Principal",
              type: "admin",
            }),
          )
          router("/dashboard")
        } else if (userType === "student") {
          // Store student session
          localStorage.setItem(
            "studentAuth",
            JSON.stringify({
              studentId: formData.username,
              name: "John Doe",
              class: "10th Grade",
              section: "A",
              type: "student",
            }),
          )
          router("/student-portal")
        }
      } else {
        setError("Please enter valid credentials")
      }
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* School Logo/Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <FaGraduationCap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">School Management System</h1>
          <p className="text-gray-600">Sign in to access your dashboard</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold">Login</h2>
            <p className="text-gray-600">Choose your user type and enter your credentials</p>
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
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                {userType === "student" ? "Student ID" : userType === "admin" ? "Username" : "Username/ID"}
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  id="username"
                  type="text"
                  placeholder={
                    userType === "student"
                      ? "Enter your student ID"
                      : userType === "admin"
                        ? "Enter your username"
                        : "Enter your username/ID"
                  }
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
                <button
                  type="button"
                  className="absolute right-0 top-0 h-full px-3 py-2 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading || !userType}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Forgot your password?{" "}
              <a href="/forgot-password" className="text-blue-600 hover:text-blue-800">
                Contact Administration
              </a>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-500">
          <p>© 2024 School Management System. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

// import {Link} from "react-router-dom";

// export default function LoginPage() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-950">
//       <div className="w-full max-w-md rounded-lg bg-white shadow-md dark:bg-gray-900">
//         <div className="space-y-1 p-6 text-center">
//           <h1 className="text-3xl font-bold">Login</h1>
//           <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">Acme School</p>
//           <p className="text-gray-500 dark:text-gray-400">
//             Enter your email and password to access the School Management System.
//           </p>
//         </div>
//         <div className="space-y-4 p-6">
//           <div className="space-y-2">
//             <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
//               Email
//             </label>
//             <input
//               id="email"
//               type="email"
//               placeholder="m@example.com"
//               required
//               className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
//             />
//           </div>
//           <div className="space-y-2">
//             <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
//               Password
//             </label>
//             <input
//               id="password"
//               type="password"
//               required
//               className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
//             />
//           </div>
//         </div>
//         <div className="flex flex-col gap-4 p-6">
//           <button
//             type="submit"
//             className="w-full rounded-md bg-blue-600 px-4 py-2 font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-blue-600 dark:hover:bg-blue-700"
//           >
//             Sign In
//           </button>
//           <p className="text-sm text-gray-500 dark:text-gray-400">
//             Don't have an account?{" "}
//             <Link
//               to="/signup"
//               className="font-medium text-blue-600 underline dark:text-blue-400"
//               prefetch={false}
//             >
//               Sign Up
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }