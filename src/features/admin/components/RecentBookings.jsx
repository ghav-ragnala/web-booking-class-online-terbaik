import React from "react";

const RecentBookings = ({ recentBookings }) => {
  const statusMappings = {
    'pending': {
      label: 'Pending',
      bg: "bg-yellow-100 dark:bg-yellow-800",
      text: "text-yellow-800 dark:text-yellow-200",
    },
    'accepted': {
      label: 'Accepted',
      bg: "bg-blue-100 dark:bg-blue-800",
      text: "text-blue-600 dark:text-blue-200",
    },
    'completed': {
      label: 'Completed',
      bg: "bg-green-100 dark:bg-green-800",
      text: "text-green-600 dark:text-green-200",
    },
    'rejected': {
      label: 'Rejected',
      bg: "bg-red-100 dark:bg-red-800",
      text: "text-red-600 dark:text-red-200",
    },
  };

  const getStatusDisplay = (status) => {
    const lowercaseStatus = status?.toLowerCase();
    return statusMappings[lowercaseStatus] || {
      label: status || 'Other',
      bg: "bg-gray-200 dark:bg-gray-700",
      text: "text-gray-600 dark:text-gray-300",
    };
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString("id-ID", options);
  };

  if (!recentBookings || recentBookings.length === 0) {
    return (
      <div className="p-4 min-h-[120px] rounded-2xl transition-all w-full border bg-white dark:bg-gray-800 border-indigo-600 shadow-md overflow-hidden">
        <h2 className="text-base font-semibold text-indigo-600 mb-4 dark:text-blue-400">
          Recent Bookings
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400">
          Tidak ada data booking terbaru.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 min-h-[120px] rounded-2xl transition-all w-full border bg-white dark:bg-gray-800 border-indigo-600 shadow-md hover:shadow-xl dark:shadow-sm overflow-x-auto">
      <h2 className="text-base font-semibold text-indigo-600 mb-4 dark:text-blue-400">
        Recent Bookings
      </h2>

      <table className="hidden md:table w-full text-sm">
        <thead>
          <tr className="text-left border-b border-indigo-600 text-indigo-600 dark:border-blue-400 dark:text-blue-400">
            <th className="py-2 px-2">No.</th>
            <th className="py-2 px-2">Kelas</th>
            <th className="py-2 px-2">User</th>
            <th className="py-2 px-2">Tanggal</th>
            <th className="py-2 px-2 text-center">Status</th>
          </tr>
        </thead>
        <tbody>
          {recentBookings.map((booking, index) => {
            const statusDisplay = getStatusDisplay(booking.status);
            return (
              <tr
                key={booking.id}
                className="border-b border-gray-200 hover:bg-gray-100 transition-colors duration-150 dark:border-gray-700 dark:hover:bg-gray-700"
              >
                <td className="py-2 px-2 text-gray-700 dark:text-gray-300">
                  {index + 1}
                </td>
                <td className="py-2 px-2 text-blue-600 dark:text-blue-200">
                  {booking.class_name}
                </td>
                <td className="py-2 px-2 text-gray-700 dark:text-gray-300">
                  <div className="truncate max-w-[150px]">{booking.user_id}</div>
                </td>
                <td className="py-2 px-2 text-gray-700 dark:text-gray-300">
                  {formatDate(booking.date)}
                </td>
                <td className="py-2 px-2 text-center">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${statusDisplay.bg} ${statusDisplay.text}`}
                  >
                    {statusDisplay.label}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="md:hidden space-y-4">
        {recentBookings.map((booking, index) => {
          const statusDisplay = getStatusDisplay(booking.status);
          return (
            <div
              key={booking.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 shadow-sm"
            >
              <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                <span className="text-gray-500 dark:text-gray-400 font-normal mr-2">{index + 1}.</span>
                {booking.class_name}
              </div>
              <div className="text-xs text-gray-700 dark:text-gray-300 mt-1">
                User: {booking.user_id}
              </div>
              <div className="text-xs text-gray-700 dark:text-gray-300">
                Tanggal: {formatDate(booking.date)}
              </div>
              <div className="mt-2 text-left">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${statusDisplay.bg} ${statusDisplay.text}`}
                >
                  {statusDisplay.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentBookings;
