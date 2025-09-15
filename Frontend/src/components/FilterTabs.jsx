import React from "react";
import { Code, Calendar, CheckCircle, Clock, Filter } from "lucide-react";

const FilterTabs = ({ filter, setFilter, problems }) => {
  const tabs = [
    { id: "all", label: "All Problems", icon: Code, count: problems.length },
    { 
      id: "due", 
      label: "Due Today", 
      icon: Clock, 
      count: problems.filter(p => p.nextDue && new Date(p.nextDue) <= new Date()).length 
    },
    { 
      id: "overdue", 
      label: "Overdue", 
      icon: Calendar, 
      count: problems.filter(p => p.nextDue && new Date(p.nextDue) < new Date() && !p.completed).length 
    },
    { 
      id: "completed", 
      label: "Completed", 
      icon: CheckCircle, 
      count: problems.filter(p => p.completed).length 
    },
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-purple-50 rounded-lg">
          <Filter className="w-5 h-5 text-purple-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Filter Problems</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
              filter === tab.id
                ? "border-blue-500 bg-blue-50 text-blue-700"
                : "border-gray-200 bg-white hover:border-gray-300 text-gray-600"
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span className="font-medium text-sm">{tab.label}</span>
            <span className={`text-xs px-2 py-1 rounded-full ${
              filter === tab.id ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterTabs;