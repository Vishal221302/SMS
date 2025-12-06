import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Menu, 
  LogOut, 
  User, 
  BookOpen, 
  Calendar, 
  FileText, 
  CreditCard, 
  Bell 
} from "lucide-react";

const StudentLayout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [studentInfo, setStudentInfo] = useState(null);
  const router = useNavigate();

  const studentNavItems = [
    { name: "Dashboard", href: "/student-portal", icon: User },
    { name: "My Profile", href: "/student-portal/profile", icon: User },
    { name: "My Grades", href: "/student-portal/grades", icon: BookOpen },
    { name: "Attendance", href: "/student-portal/attendance", icon: Calendar },
    { name: "Assignments", href: "/student-portal/assignments", icon: FileText },
    { name: "Fee Status", href: "/student-portal/fees", icon: CreditCard },
    { name: "Notices", href: "/student-portal/notices", icon: Bell },
  ];

  useEffect(() => {
    const auth = localStorage.getItem("studentAuth");
    if (auth) {
      setStudentInfo(JSON.parse(auth));
    } else {
      router("/");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("studentAuth");
    router("/");
  };

  if (!studentInfo) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow pt-5 bg-white border-r border-gray-200">
          <div className="flex items-center flex-shrink-0 px-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">{studentInfo.name}</p>
                <p className="text-xs text-gray-500">
                  {studentInfo.class} - {studentInfo.section}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-5 flex-grow flex flex-col">
            <nav className="flex-1 px-2 space-y-1">
              {studentNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
                    onClick={() => router(item.href)}
                  >
                    <Icon className="mr-3 h-4 w-4" />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="flex-shrink-0 p-4">
            <button
              className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-700 rounded-md border border-gray-300 hover:bg-gray-100 hover:text-gray-900"
              onClick={handleLogout}
            >
              <LogOut className="mr-3 h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 md:hidden ${isMobileMenuOpen ? "block" : "hidden"}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setIsMobileMenuOpen(false)}></div>
        <div className="relative flex flex-col w-full max-w-xs h-full bg-white">
          <div className="flex items-center p-4 border-b border-gray-200">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">{studentInfo.name}</p>
              <p className="text-xs text-gray-500">
                {studentInfo.class} - {studentInfo.section}
              </p>
            </div>
            <button
              type="button"
              className="ml-auto inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="sr-only">Close sidebar</span>
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="h-0 flex-1 overflow-y-auto">
            <nav className="px-2 space-y-1">
              {studentNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
                    onClick={() => {
                      router(item.href);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <Icon className="mr-3 h-4 w-4" />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="p-4 border-t border-gray-200">
            <button
              className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-700 rounded-md border border-gray-300 hover:bg-gray-100 hover:text-gray-900"
              onClick={handleLogout}
            >
              <LogOut className="mr-3 h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Mobile header */}
        <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <span className="sr-only">Open sidebar</span>
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-semibold">Student Portal</h1>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              onClick={handleLogout}
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default StudentLayout;