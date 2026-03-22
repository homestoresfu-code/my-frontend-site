import React, { useEffect, useState } from "react";
import axios from "axios";
import { Dialog } from "@headlessui/react";

const UserTreeModal = ({ isOpen, onClose, rootUserId }) => {
  const [treeData, setTreeData] = useState(null);

  useEffect(() => {
    if (isOpen && rootUserId) {
      fetchTreeData(rootUserId);
    }
  }, [isOpen, rootUserId]);

  const fetchTreeData = async (userId) => {
    try {
      const res = await axios.get(`/api/tree/${userId}`);
      setTreeData(res.data);
    } catch (err) {
      console.error("Tree fetch error:", err);
    }
  };

  const renderTree = (user) => {
    if (!user) return null;

    return (
      <div className="flex flex-col items-center">
        <div className="bg-yellow-200 text-black px-4 py-2 rounded-xl shadow-md font-semibold my-2">
          {user.name} ({user.userId})
        </div>
        <div className="flex space-x-10">
          <div>{renderTree(user.left)}</div>
          <div>{renderTree(user.right)}</div>
        </div>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        <Dialog.Panel className="bg-white p-6 rounded-2xl w-full max-w-4xl shadow-xl border-4 border-yellow-400">
          <Dialog.Title className="text-2xl font-bold text-center mb-4 text-yellow-700">User Tree View</Dialog.Title>
          <div className="overflow-auto max-h-[80vh]">{treeData ? renderTree(treeData) : "Loading tree..."}</div>
          <div className="mt-4 text-center">
            <button onClick={onClose} className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500">
              Close
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default UserTreeModal;
