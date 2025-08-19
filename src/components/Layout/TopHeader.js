import React from 'react';
import { Menu } from '@headlessui/react';
import {
  Bars3Icon,
  BellIcon,
  SunIcon,
  MoonIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../context/AuthContext';

const TopHeader = ({ onMenuClick, darkMode, onToggleDarkMode }) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <div className="flex justify-between h-16 px-4">
        <button
          onClick={onMenuClick}
          className="px-4 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 md:hidden"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>

        <div className="flex items-center">
          <button
            onClick={onToggleDarkMode}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400"
          >
            {darkMode ? (
              <SunIcon className="h-6 w-6" />
            ) : (
              <MoonIcon className="h-6 w-6" />
            )}
          </button>

          <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400">
            <BellIcon className="h-6 w-6" />
          </button>

          <Menu as="div" className="ml-3 relative">
            <Menu.Button className="flex items-center">
              <UserCircleIcon className="h-8 w-8 text-gray-400" />
            </Menu.Button>

            <Menu.Items className="absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white dark:bg-gray-700 ring-1 ring-black ring-opacity-5">
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={logout}
                    className={`${
                      active ? 'bg-gray-100 dark:bg-gray-600' : ''
                    } block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 w-full text-left`}
                  >
                    Sign out
                  </button>
                )}
              </Menu.Item>
            </Menu.Items>
          </Menu>
        </div>
      </div>
    </header>
  );
};

export default TopHeader;
