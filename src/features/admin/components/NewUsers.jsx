import React from "react";

const NewUsers = ({ users = [] }) => {
  return (
    <div className="p-4 min-h-[120px] rounded-2xl transition-all w-full border bg-white dark:bg-gray-800 border-indigo-600 shadow-md hover:shadow-xl dark:shadow-sm">
      <h2 className="text-base font-semibold text-indigo-600 dark:text-blue-400 mb-4">
        New Users
      </h2>
      <ul className="space-y-2 text-sm">
        {users.map((user, i) => (
          <li
            key={i}
            className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-1"
          >
            <span className="text-gray-800 font-medium dark:text-gray-100">
              {user.name}
            </span>
            <span className="text-gray-500 text-xs dark:text-gray-400">
              {user.date}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NewUsers;
