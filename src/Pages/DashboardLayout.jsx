
import React, { useState } from 'react';
import { DashboardSidebar } from '../components/sidebarmenu/Dashboard-sidebar';
 import { Header } from '../components/dashboard/Header';

export function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardSidebar 
        open={sidebarOpen} 
        setOpen={setSidebarOpen} 
        collapsed={sidebarCollapsed} 
      />

      <div 
        className={`transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-16" : "lg:pl-64"
        }`}
      >
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          onCollapseToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          collapsed={sidebarCollapsed}
        />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

// import React, { useState } from 'react';
// import { DashboardSidebar } from '../components/sidebarmenu/Dashboard-sidebar';
// import { Header } from '../components/dashboard/Header'; 

// export function DashboardLayout({ children }) {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <DashboardSidebar open={sidebarOpen} setOpen={setSidebarOpen} />

//       <div className="lg:pl-64">
//         <Header onMenuClick={() => setSidebarOpen(true)} />

//         <main className="p-6">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }