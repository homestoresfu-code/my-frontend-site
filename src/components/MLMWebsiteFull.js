import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogOut, MoreHorizontal } from "lucide-react";

function BinaryTreeNode({ node }) {
  if (!node) return null;
  return (
    <div className="flex flex-col items-center">
      <div className="bg-[#203a5c] text-white p-2 rounded text-center w-44 shadow-md border border-gray-500">
        <p className="font-semibold text-base">{node.name}</p>
        <p className="text-sm text-gray-300">ID: {node.userId}</p>
        <span className={`text-xs font-medium ${node.isActive ? 'text-green-400' : 'text-red-400'}`}>
          {node.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>
      {(node.left || node.right) && (
        <div className="flex justify-center mt-4 w-full gap-4">
          <BinaryTreeNode node={node.left} />
          <BinaryTreeNode node={node.right} />
        </div>
      )}
    </div>
  );
}

export default function MLMWebsiteFull() {
  const [dashboard, setDashboard] = useState(null);
  const [showDownline, setShowDownline] = useState(false);
  const [activePopup, setActivePopup] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return navigate("/login");

    axios.get(`https://home-store.in/api/user/dashboard/${userId}`)
      .then((res) => setDashboard(res.data))
      .catch((err) => console.error("Dashboard Error:", err));
  }, []);

  if (!dashboard) return <p className="text-white p-4">Loading Dashboard...</p>;

  const { name, userId, metrics, downlineTree } = dashboard;

  const metricBoxes = [
    { label: 'TOTAL LEFT USERS', value: metrics.totalLeft },
    { label: 'TOTAL RIGHT USERS', value: metrics.totalRight },
    { label: "ACTIVE LEFT", value: metrics.activeLeft },
    { label: "ACTIVE RIGHT", value: metrics.activeRight },
    { label: "THIS MONTH'S INCOME", value: `₹${metrics.monthlyIncome}` },
    { label: "TOTAL DOWNLINE MEMBER", value: metrics.totalDownline },
    { label: "TOTAL DOWNLINE ACTIVE MEMBERS", value: metrics.totalActiveDownline }
  ];

  const handleCardClick = (type) => {
    setActivePopup(type);
    if (type === 'TOTAL DOWNLINE MEMBER') setShowDownline(true);
  };

  return (
    <div className="p-4 space-y-4 bg-[#0a1a2f] min-h-screen text-white">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Welcome, {name} ({userId})</h2>
        <MoreHorizontal className="cursor-pointer" onClick={() => alert('Menu: Change Password, KYC, Profile Update')} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {metricBoxes.map((box, i) => (
          <Card key={i} className="bg-[#142d4c] cursor-pointer" onClick={() => handleCardClick(box.label)}>
            <CardContent className="text-center pt-4">
              <p className="text-yellow-300 text-sm">{box.label}</p>
              <p className="text-2xl font-bold text-white">{box.value}</p>
              <p className="text-xs text-gray-400 mt-1">Click to view more</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {showDownline && (
        <div className="bg-[#1c2e4a] p-4 rounded-lg mt-6">
          <h3 className="text-white text-center text-xl font-bold mb-4">Your Downline Tree</h3>
          <div className="flex justify-center overflow-x-auto">
            <BinaryTreeNode node={downlineTree} />
          </div>
        </div>
      )}

      <div className="text-center mt-6">
        <Button className="text-black border border-yellow-400 bg-yellow-300 hover:bg-yellow-400" variant="outline">VIEW GENEALOGY</Button>
      </div>

      <div className="text-center mt-4">
        <Button className="text-white border border-red-400 bg-red-500 hover:bg-red-600" variant="outline">
          <LogOut className="mr-2 w-4 h-4" /> Logout
        </Button>
      </div>

      {activePopup && activePopup !== 'TOTAL DOWNLINE MEMBER' && (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-60 z-50">
          <div className="bg-[#203a5c] p-6 rounded shadow-lg max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">{activePopup}</h3>
            <p>Detailed popup logic based on box clicked goes here.</p>
            <Button onClick={() => setActivePopup(null)} className="mt-4 w-full">Close</Button>
          </div>
        </div>
      )}
    </div>
  );
}
