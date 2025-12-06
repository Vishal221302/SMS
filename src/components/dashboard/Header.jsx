import React from 'react';
import { Menu, Bell, Search, PanelLeftClose, PanelLeft } from 'lucide-react';
import { ProfileDropdown } from './ProfileDropdown';

export function Header({ onMenuClick, onCollapseToggle, collapsed }) {
  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="-m-2.5 p-2.5 text-gray-700 lg:hidden hover:bg-gray-100 rounded-md"
      >
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Collapse toggle button (desktop) */}
      <button
        onClick={onCollapseToggle}
        className="hidden lg:flex -m-2.5 p-2.5 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md"
      >
        {collapsed ? (
          <PanelLeft className="h-5 w-5" aria-hidden="true" />
        ) : (
          <PanelLeftClose className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {/* Separator */}
      <div className="h-6 w-px bg-gray-200" aria-hidden="true" />

      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        {/* Search bar */}
        <div className="relative flex flex-1 items-center">
          <Search className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-400 ml-3" />
          <input
            className="block h-full w-full border-0 py-0 pl-10 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm bg-gray-50 rounded-md"
            placeholder="Search students, teachers, courses..."
            type="search"
          />
        </div>

        {/* Right side icons */}
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          {/* Notification bell */}
          <button className="p-2.5 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-md">
            <Bell className="h-5 w-5" />
          </button>

          {/* Separator */}
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />

          {/* Profile dropdown */}
          <ProfileDropdown />
        </div>
      </div>
    </div>
  );
}


// import React from 'react';
// import { Menu, Bell, Search } from 'lucide-react';
// import { ProfileDropdown } from './ProfileDropdown';

// export function Header({ onMenuClick }) {
//   return (
//     <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
//       <button
//         type="button"
//         className="-m-2.5 p-2.5 text-gray-700 lg:hidden hover:bg-gray-100 rounded-md"
//         onClick={onMenuClick}
//       >
//         <Menu className="h-6 w-6" aria-hidden="true" />
//       </button>

//       {/* Separator */}
//       <div className="h-6 w-px bg-gray-200 lg:hidden" aria-hidden="true" />

//       <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
//         <div className="relative flex flex-1 items-center">
//           <Search className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-400 ml-3" />
//           <input
//             className="block h-full w-full border-0 py-0 pl-10 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm bg-gray-50"
//             placeholder="Search students, teachers, courses..."
//             type="search"
//           />
//         </div>
//         <div className="flex items-center gap-x-4 lg:gap-x-6">
//           <button
//             type="button"
//             className="p-2.5 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-md"
//           >
//             <Bell className="h-5 w-5" />
//           </button>

//           {/* Separator */}
//           <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />

//           <div className="profile-dropdown">
//             <ProfileDropdown/>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }