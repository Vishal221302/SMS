
import { FaUsers, FaGraduationCap, FaDollarSign, FaCalendarAlt, FaBell } from "react-icons/fa";
import { FiTrendingUp, FiAlertCircle } from "react-icons/fi";
import { DashboardLayout } from "./DashboardLayout";

const Dashboard = () => {
  return (
    <DashboardLayout>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">School Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to your school management system</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {/* Total Students Card */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
            <FaUsers className="h-4 w-4" />
            Total Students
          </div>
          <div className="text-2xl font-bold text-blue-600 mt-2">1,234</div>
          <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
            <FiTrendingUp className="h-3 w-3" />
            +12% from last month
          </p>
        </div>

        {/* Total Teachers Card */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
            <FaGraduationCap className="h-4 w-4" />
            Total Teachers
          </div>
          <div className="text-2xl font-bold text-green-600 mt-2">89</div>
          <p className="text-xs text-gray-500 mt-1">+3 new this month</p>
        </div>

        {/* Pending Fees Card */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
            <FaDollarSign className="h-4 w-4" />
            Pending Fees
          </div>
          <div className="text-2xl font-bold text-orange-600 mt-2">₹2,45,680</div>
          <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
            <FiAlertCircle className="h-3 w-3" />
            156 students pending
          </p>
        </div>

        {/* Upcoming Events Card */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
            <FaCalendarAlt className="h-4 w-4" />
            Upcoming Events
          </div>
          <div className="text-2xl font-bold text-purple-600 mt-2">8</div>
          <p className="text-xs text-gray-500 mt-1">Next 30 days</p>
        </div>

        {/* Active Notices Card */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
            <FaBell className="h-4 w-4" />
            Active Notices
          </div>
          <div className="text-2xl font-bold text-red-600 mt-2">12</div>
          <p className="text-xs text-gray-500 mt-1">3 urgent notices</p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Holidays & Events */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <FaCalendarAlt className="h-5 w-5" />
              Upcoming Holidays & Events
            </h2>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">Annual Sports Day</h4>
                <p className="text-sm text-gray-600">March 15, 2024</p>
              </div>
              <span className="px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-800">Event</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">Holi Festival</h4>
                <p className="text-sm text-gray-600">March 25, 2024</p>
              </div>
              <span className="px-2 py-1 rounded-md text-xs border border-gray-300">Holiday</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">Parent-Teacher Meeting</h4>
                <p className="text-sm text-gray-600">March 30, 2024</p>
              </div>
              <span className="px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-800">Meeting</span>
            </div>
            <button className="w-full py-2 border rounded-md hover:bg-gray-50">
              View All Events
            </button>
          </div>
        </div>

        {/* Recent Notices */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <FaBell className="h-5 w-5" />
              Recent Notices
            </h2>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
              <FiAlertCircle className="h-4 w-4 text-red-500 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">Urgent: Fee Payment Deadline</h4>
                <p className="text-sm text-gray-600 mt-1">All pending fees must be cleared by March 20, 2024</p>
                <p className="text-xs text-gray-500 mt-2">Posted 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
              <FaBell className="h-4 w-4 text-yellow-500 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">Exam Schedule Released</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Final examination schedule for all classes is now available
                </p>
                <p className="text-xs text-gray-500 mt-2">Posted 1 day ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <FaBell className="h-4 w-4 text-blue-500 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">New Library Books Available</h4>
                <p className="text-sm text-gray-600 mt-1">200+ new books added to the school library collection</p>
                <p className="text-xs text-gray-500 mt-2">Posted 3 days ago</p>
              </div>
            </div>
            <button className="w-full py-2 border rounded-md hover:bg-gray-50">
              View All Notices
            </button>
          </div>
        </div>
      </div>
      </div>
      </DashboardLayout>
  );
};

export default Dashboard;

// import React from 'react';
// import { DashboardLayout } from './DashboardLayout';  

// export default function Dashboard() {
//   return (
//     <DashboardLayout>
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">School Dashboard</h1>
//           <p className="text-gray-600 mt-2">Welcome to your school management system</p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {/* Card 1 - Total Students */}
//           <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
//             <div className="px-5 pt-4 pb-3 border-b border-gray-200">
//               <h3 className="text-sm font-medium text-gray-600">Total Students</h3>
//             </div>
//             <div className="px-5 py-4">
//               <div className="text-2xl font-bold text-blue-600">1,234</div>
//               <p className="text-xs text-gray-500 mt-1">+12% from last month</p>
//             </div>
//           </div>

//           {/* Card 2 - Total Teachers */}
//           <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
//             <div className="px-5 pt-4 pb-3 border-b border-gray-200">
//               <h3 className="text-sm font-medium text-gray-600">Total Teachers</h3>
//             </div>
//             <div className="px-5 py-4">
//               <div className="text-2xl font-bold text-green-600">89</div>
//               <p className="text-xs text-gray-500 mt-1">+3 new this month</p>
//             </div>
//           </div>

//           {/* Card 3 - Active Courses */}
//           <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
//             <div className="px-5 pt-4 pb-3 border-b border-gray-200">
//               <h3 className="text-sm font-medium text-gray-600">Active Courses</h3>
//             </div>
//             <div className="px-5 py-4">
//               <div className="text-2xl font-bold text-purple-600">45</div>
//               <p className="text-xs text-gray-500 mt-1">Across all grades</p>
//             </div>
//           </div>

//           {/* Card 4 - Attendance Rate */}
//           <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
//             <div className="px-5 pt-4 pb-3 border-b border-gray-200">
//               <h3 className="text-sm font-medium text-gray-600">Attendance Rate</h3>
//             </div>
//             <div className="px-5 py-4">
//               <div className="text-2xl font-bold text-emerald-600">94.2%</div>
//               <p className="text-xs text-gray-500 mt-1">This week</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// }