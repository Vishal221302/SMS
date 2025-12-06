import React, { useState } from 'react';
import { ChevronDown, User, Settings, LogOut } from 'lucide-react';

export function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    // Add logout logic here
    console.log("Logging out...");
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative">
      {/* Dropdown trigger */}
      <button
        onClick={toggleDropdown}
        className="flex items-center gap-x-1 text-sm font-semibold leading-6 text-gray-900 hover:bg-gray-50 rounded-md px-3 py-2 transition-colors"
      >
        <div className="h-8 w-8 rounded-full overflow-hidden bg-blue-600 flex items-center justify-center">
          <img 
            src="/placeholder.svg?height=32&width=32" 
            alt="Admin" 
            className="h-full w-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <span className="text-white text-sm">AD</span>
        </div>
        <span className="hidden lg:flex lg:items-center">
          <span className="ml-2" aria-hidden="true">
            Admin User
          </span>
          <ChevronDown className="ml-2 h-4 w-4 text-gray-400" aria-hidden="true" />
        </span>
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
          <div className="py-1">
            {/* User info */}
            <div className="px-4 py-2">
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs text-gray-500">admin@school.edu</p>
            </div>
            
            <div className="border-t border-gray-100"></div>
            
            {/* Menu items */}
            <button className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </button>
            
            <button className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </button>
            
            <div className="border-t border-gray-100"></div>
            
            <button 
              onClick={handleLogout}
              className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}