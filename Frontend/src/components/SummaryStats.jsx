import React from "react";
import { BarChart3, Code, CheckCircle, Clock, Calendar } from "lucide-react";

const SummaryStats = ({ problems }) => {
  const total = problems.length;
  const completed = problems.filter((p) => p.completed).length;
  const due = problems.filter((p) => p.nextDue && new Date(p.nextDue) <= new Date() && !p.completed).length;
  const overdue = problems.filter((p) => p.nextDue && new Date(p.nextDue) < new Date() && !p.completed).length;
  
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  const stats = [
    { label: "Total Problems", value: total, icon: Code, color: "bg-blue-500", bgColor: "bg-blue-50" },
    { label: "Completed", value: completed, icon: CheckCircle, color: "bg-green-500", bgColor: "bg-green-50" },
    { label: "Due Today", value: due, icon: Clock, color: "bg-yellow-500", bgColor: "bg-yellow-50" },
    { label: "Overdue", value: overdue, icon: Calendar, color: "bg-red-500", bgColor: "bg-red-50" },
  ];

  return (
    <div className="mt-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-50 rounded-lg">
          <BarChart3 className="w-5 h-5 text-indigo-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Progress Overview</h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className={`${stat.bgColor} rounded-xl p-4 border border-opacity-20`}>
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 ${stat.color} rounded-lg`}>
                <stat.icon className="w-4 h-4 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
      
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Completion Rate</h3>
          <span className="text-2xl font-bold text-indigo-600">{completionRate}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          {completed} of {total} problems completed
        </p>
      </div>
    </div>
  );
};

export default SummaryStats;