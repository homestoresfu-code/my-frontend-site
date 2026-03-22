// frontend-new/src/components/TreeDataModal.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Dialog } from '@headlessui/react';

const TreeNode = ({ user }) => {
  const [children, setChildren] = useState([]);
  const [showChildren, setShowChildren] = useState(false);

  const toggleChildren = async () => {
    if (!showChildren) {
      const res = await axios.get(`/api/users/downline/${user.userId}`);
      setChildren(res.data);
    }
    setShowChildren(!showChildren);
  };

  return (
    <div style={{ marginLeft: 20 }}>
      <div
        onClick={toggleChildren}
        style={{
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          fontWeight: 'bold',
          color: user.isActive ? 'blue' : 'red',
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: user.isActive ? 'blue' : 'red',
            marginRight: 8,
          }}
        ></span>
        {user.name} ({user.userId})
      </div>
      {showChildren && (
        <div style={{ marginTop: 8 }}>
          {children.map((child) => (
            <TreeNode key={child._id} user={child} />
          ))}
        </div>
      )}
    </div>
  );
};

const TreeDataModal = ({ isOpen, onClose, selectedUser }) => {
  const [rootUser, setRootUser] = useState(null);

  useEffect(() => {
    const fetchRoot = async () => {
      if (selectedUser) {
        const res = await axios.get(`/api/users/${selectedUser.userId}`);
        setRootUser(res.data);
      }
    };
    fetchRoot();
  }, [selectedUser]);

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed z-50 inset-0 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        <Dialog.Panel className="bg-white rounded shadow-lg p-6 w-full max-w-3xl">
          <Dialog.Title className="text-xl font-bold mb-4">User Tree</Dialog.Title>
          <div className="max-h-[70vh] overflow-y-auto">
            {rootUser ? (
              <TreeNode user={rootUser} />
            ) : (
              <p>Loading user data...</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="mt-4 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            Close
          </button>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default TreeDataModal;
