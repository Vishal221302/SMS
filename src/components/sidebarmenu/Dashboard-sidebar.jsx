import React, { useState, Fragment, useEffect } from 'react';
import { 
  FaHome, 
  FaUsers, 
  FaBookOpen, 
  FaCalendarAlt, 
  FaClipboardList, 
  FaChartBar, 
  FaCog,
  FaGraduationCap,
  FaChevronDown,
  FaChevronRight,
  FaUserCheck,
  FaFileAlt,
  FaTimes
} from 'react-icons/fa';
import {
  BookOpen,
  UserCheck,
  DollarSign,
  Settings,
  CreditCard,
  Receipt,
  AlertTriangle,
  BarChart3,
  GraduationCap,
  Users,
  TrendingUp,
  Calendar,
  CalendarDays,
  Star,
  PenTool,
  ClipboardCheck,
  Award,
  MessageSquare,
  Bell,
  FileText,
  Send,
  ClipboardList,
} from "lucide-react"
import { useNavigate, useLocation } from 'react-router-dom'; // Added useLocation

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: FaHome, current: true },
  {
    name: "Students",
    href: "/students",
    icon: FaGraduationCap,
    current: false,
    submenu: [
      { name: "Student List", href: "/students/list", icon: FaUserCheck, current: false },
    ],
  },
  {
    name: "Teachers", href: "/teachers", icon: FaUsers, current: false,
    submenu: [
      { name: "Teacher List", href: "/teachers/list", icon: UserCheck, current: false },
      { name: "Assignment", href: "/teachers/assignments", icon:ClipboardCheck , current: false },
      { name: "Subject", href: "/teachers/subject", icon: BookOpen, current: false },
    ]
  },
  {
    name: "Fee Management", href: "/fees", icon: DollarSign, current: false,
     submenu: [
      { name: "Fee Structure", href: "/fees/structure", icon: Settings, current: false },
      { name: "Payment Recording", href: "/fees/payments", icon: CreditCard, current: false },
      { name: "Fee Receipts", href: "/fees/receipts", icon: Receipt, current: false },
      { name: "Pending Fees", href: "/fees/pending", icon: AlertTriangle, current: false },
    ],
  },
  {
    name: "Attendance", href: "/attendance", icon: FaClipboardList, current: false,
    submenu: [
      { name: "Dashboard", href: "/attendance", icon: BarChart3, current: false },
      { name: "Student Attendance", href: "/attendance/students", icon: GraduationCap, current: false },
      { name: "Teacher Attendance", href: "/attendance/teachers", icon: Users, current: false },
      { name: "Reports", href: "/attendance/reports", icon: TrendingUp, current: false },
    ],
  },
  {
    name: "Events & Holidays",
    href: "/calendar",
    icon: Calendar,
    current: false,
    submenu: [
      { name: "School Calendar", href: "/calendar", icon: Calendar, current: false },
      { name: "Holiday Management", href: "/holidays", icon: CalendarDays, current: false },
      { name: "Event Management", href: "/events", icon: Star, current: false },
    ],
  },
  {
    name: "Exams & Results",
    href: "/exams",
    icon: PenTool,
    current: false,
    submenu: [
      { name: "Schedule Exams", href: "/exams/schedule", icon: Calendar, current: false },
      { name: "Enter Marks", href: "/exams/marks", icon: ClipboardCheck, current: false },
      { name: "Report Cards", href: "/exams/reports", icon: Award, current: false },
    ],
  },
  {
    name: "Communication",
    href: "/communication",
    icon: MessageSquare,
    current: false,
    submenu: [
      { name: "Notice Board", href: "/notice-board", icon: Bell, current: false },
      { name: "Notice Management", href: "/notices", icon: FileText, current: false },
      { name: "Messaging System", href: "/messages", icon: Send, current: false },
    ],
  },
  {
    name: "Reports",
    href: "/reports",
    icon: BarChart3,
    current: false,
    submenu: [
      { name: "Student Reports", href: "/reports/students", icon: GraduationCap, current: false },
      { name: "Fee Reports", href: "/reports/fees", icon: DollarSign, current: false },
      { name: "Attendance Reports", href: "/reports/attendance", icon: ClipboardList, current: false },
    ],
  },

];

export function DashboardSidebar({ open, setOpen, collapsed }) {
  return (
    <>
      {/* Mobile sidebar */}
      <div className={`lg:hidden fixed inset-0 z-50 ${open ? 'block' : 'hidden'}`}>
        <div 
          className="fixed inset-0 bg-gray-900/80 transition-opacity" 
          onClick={() => setOpen(false)}
        />
        
        <div className="fixed inset-0 flex">
          <div className={`relative mr-16 flex w-full max-w-xs flex-1 transform transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
              <button 
                type="button" 
                className="-m-2.5 p-2.5 text-white"
                onClick={() => setOpen(false)}
              >
                <FaTimes className="h-6 w-6" />
              </button>
            </div>
            <SidebarContent collapsed={false} />
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div
        className={`hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:flex-col transition-all duration-300 ${collapsed ? 'lg:w-16' : 'lg:w-64'}`}
      >
        <SidebarContent collapsed={collapsed} />
      </div>
    </>
  );
}

function SidebarContent({ collapsed }) {
  const [expandedMenus, setExpandedMenus] = useState([]);
  const navigate = useNavigate();
  const location = useLocation(); // Get current location
  
  useEffect(() => {
    const menusToExpand = [];

    navigation.forEach((item) => {
      // Update current status for main menu items
      item.current = isMenuItemActive(item.href, location.pathname);
      
      if (item.submenu) {
        // Update current status for submenu items
        item.submenu.forEach(subItem => {
          subItem.current = isMenuItemActive(subItem.href, location.pathname);
        });
        
        const hasActiveSubmenu = item.submenu.some((subItem) => isMenuItemActive(subItem.href, location.pathname));
        if (hasActiveSubmenu) {
          menusToExpand.push(item.name);
        }
      }
    });

    setExpandedMenus((prev) => {
      const newExpanded = [...new Set([...prev, ...menusToExpand])];
      return newExpanded;
    });
  }, [location.pathname]); // Depend on location.pathname

  const toggleSubmenu = (menuName) => {
    setExpandedMenus((prev) =>
      prev.includes(menuName) ? prev.filter((name) => name !== menuName) : [...prev, menuName]
    );
  };

  const isMenuItemActive = (href, currentPath) => {
    if (href === '/' && currentPath === '/') return true;
    if (href !== '/' && currentPath.startsWith(href)) return true;
    return false;
  };

  const handleMenuClick = (item) => {
    if (item.submenu && !collapsed) {
      toggleSubmenu(item.name);
    } else if (item.href) {
      navigate(item.href);
    }
  };

  return (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white border-r border-gray-200 px-3 pb-4">
      <div className="flex h-16 shrink-0 items-center justify-center">
        {collapsed ? (
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <FaGraduationCap className="w-5 h-5 text-white" />
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <FaGraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">EduManage</span>
          </div>
        )}
      </div>
      <nav className="flex flex-1 flex-col">
        <ul className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul className="space-y-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  {item.submenu ? (
                    <div>
                      {/* Parent menu item with submenu */}
                      <div className="relative group">
                        <button
                          onClick={() => handleMenuClick(item)}
                          className={`
                            ${item.current ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}
                            group flex gap-x-3 rounded-l-md py-2 text-sm leading-6 font-medium transition-colors w-full
                            ${collapsed ? 'px-2 justify-center' : 'pl-3 pr-2 justify-between'}
                          `}
                        >
                          <div className="flex items-center gap-x-3">
                            <item.icon
                              className={`
                                ${item.current ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-600'}
                                h-5 w-5 shrink-0
                              `}
                            />
                            {!collapsed && item.name}
                          </div>
                          {!collapsed && (
                            <div className="flex items-center">
                              {expandedMenus.includes(item.name) ? (
                                <FaChevronDown className="h-4 w-4 text-gray-400" />
                              ) : (
                                <FaChevronRight className="h-4 w-4 text-gray-400" />
                              )}
                            </div>
                          )}
                        </button>
                        {collapsed && (
                          <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                            {item.name}
                          </div>
                        )}
                      </div>

                      {/* Submenu items */}
                      {!collapsed && expandedMenus.includes(item.name) && (
                        <ul className="mt-1 space-y-1 pl-6">
                          {item.submenu.map((subItem) => (
                            <li key={subItem.name}>
                              <a
                                href={subItem.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigate(subItem.href);
                                }}
                                className={`
                                  ${subItem.current ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600' : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'}
                                  group flex gap-x-3 rounded-l-md py-2 pl-3 pr-2 text-sm leading-6 font-medium transition-colors cursor-pointer
                                `}
                              >
                                <subItem.icon
                                  className={`
                                    ${subItem.current ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-600'}
                                    h-4 w-4 shrink-0
                                  `}
                                />
                                {subItem.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    /* Regular menu item without submenu */
                    <div className="relative group">
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(item.href);
                        }}
                        className={`
                          ${item.current ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}
                          group flex gap-x-3 rounded-l-md py-2 text-sm leading-6 font-medium transition-colors cursor-pointer
                          ${collapsed ? 'px-2 justify-center' : 'pl-3 pr-2'}
                        `}
                      >
                        <item.icon
                          className={`
                            ${item.current ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-600'}
                            h-5 w-5 shrink-0
                          `}
                        />
                        {!collapsed && item.name}
                      </a>
                      {collapsed && (
                        <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                          {item.name}
                        </div>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  );
}



// import React, { Fragment, useState, useEffect } from 'react';
// import { X, Home, Users, BookOpen, Calendar, ClipboardList, BarChart3, Settings, GraduationCap } from 'lucide-react';

// const navigation = [
//   {
//     name: "Dashboard", href: "/", icon: Home, current: true,
//     submenu: [
//       { name: "Student List", href: "/students/list", icon: UserCheck, current: false },
//       { name: "Student Documents", href: "/students/documents", icon: FileText, current: false },
//     ],
//   },
//   { name: "Students", href: "/students", icon: GraduationCap, current: false },
//   { name: "Teachers", href: "/teachers", icon: Users, current: false },
//   { name: "Courses", href: "/courses", icon: BookOpen, current: false },
//   { name: "Schedule", href: "/schedule", icon: Calendar, current: false },
//   { name: "Attendance", href: "/attendance", icon: ClipboardList, current: false },
//   { name: "Reports", href: "/reports", icon: BarChart3, current: false },
//   { name: "Settings", href: "/settings", icon: Settings, current: false },
// ];

// export function DashboardSidebar({ open, setOpen, collapsed }) {
//   const [isMobileOpen, setIsMobileOpen] = useState(open);
//   const [isAnimating, setIsAnimating] = useState(false);

//   useEffect(() => {
//     setIsMobileOpen(open);
//   }, [open]);

//   const handleClose = () => {
//     setIsAnimating(true);
//     setTimeout(() => {
//       setOpen(false);
//       setIsAnimating(false);
//     }, 300);
//   };

//   return (
//     <>
//       {/* Mobile sidebar */}
//       {isMobileOpen && (
//         <div className="relative z-50 lg:hidden">
//           {/* Overlay */}
//           <div 
//             className={`fixed inset-0 bg-gray-900/80 transition-opacity duration-300 ${
//               isAnimating ? 'opacity-0' : 'opacity-100'
//             }`}
//             onClick={handleClose}
//           />

//           {/* Sidebar panel */}
//           <div className="fixed inset-0 flex">
//             <div 
//               className={`relative mr-16 flex w-full max-w-xs flex-1 transition-transform duration-300 ${
//                 isAnimating ? '-translate-x-full' : 'translate-x-0'
//               }`}
//             >
//               <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
//                 <button 
//                   type="button" 
//                   className="-m-2.5 p-2.5"
//                   onClick={handleClose}
//                 >
//                   <X className="h-6 w-6 text-white" aria-hidden="true" />
//                 </button>
//               </div>
//               <SidebarContent collapsed={false} />
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Desktop sidebar */}
//       <div 
//         className={`hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:flex-col transition-all duration-300 ${
//           collapsed ? "lg:w-16" : "lg:w-64"
//         }`}
//       >
//         <SidebarContent collapsed={collapsed} />
//       </div>
//     </>
//   );
// }

// function SidebarContent({ collapsed }) {
//   return (
//     <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white border-r border-gray-200 px-3 pb-4">
//       <div className="flex h-16 shrink-0 items-center justify-center">
//         {collapsed ? (
//           <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
//             <GraduationCap className="w-5 h-5 text-white" />
//           </div>
//         ) : (
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
//               <GraduationCap className="w-5 h-5 text-white" />
//             </div>
//             <span className="text-xl font-bold text-gray-900">EduManage</span>
//           </div>
//         )}
//       </div>
//       <nav className="flex flex-1 flex-col">
//         <ul className="flex flex-1 flex-col gap-y-7">
//           <li>
//             <ul className="space-y-1">
//               {navigation.map((item) => (
//                 <li key={item.name}>
//                   <div className="relative group">
//                     <a
//                       href={item.href}
//                       className={`
//                         ${item.current
//                           ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
//                           : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}
//                         group flex gap-x-3 rounded-l-md py-2 text-sm leading-6 font-medium transition-colors
//                         ${collapsed ? "px-2 justify-center" : "pl-3 pr-2"}
//                       `}
//                     >
//                       <item.icon
//                         className={`
//                           ${item.current ? "text-blue-600" : "text-gray-400 group-hover:text-blue-600"}
//                           h-5 w-5 shrink-0
//                         `}
//                         aria-hidden="true"
//                       />
//                       {!collapsed && item.name}
//                     </a>
//                     {collapsed && (
//                       <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
//                         {item.name}
//                       </div>
//                     )}
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </li>
//         </ul>
//       </nav>
//     </div>
//   );
// }


