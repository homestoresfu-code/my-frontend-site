import React from "react";

export default function BinaryTreeNode({ user }) {
  if (!user) return null;

  return (
    <div className="bg-yellow-100 rounded-2xl shadow-lg p-4 w-64 text-center border-2 border-yellow-300">
      <div className="text-3xl">👤</div>
      <div className="font-semibold text-lg mt-2 text-gray-800">
        {user.username || "Unnamed User"}
      </div>
      
      {user.mobile && (
        <p className="text-sm text-gray-600 mt-1">📱 {user.mobile}</p>
      )}

      {user.status && (
        <p className="text-sm text-gray-700 mt-1">Status: {user.status}</p>
      )}

      <div className="mt-2 font-medium text-green-700">
        {user.active ? "🟢 Active" : "🔴 Inactive"}
      </div>
    </div>
  );
}
