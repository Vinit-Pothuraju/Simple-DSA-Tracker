import React from "react";
import { Code } from "lucide-react";
import ProblemCard from "./ProblemCard";

const ProblemList = ({ problems, filter, onUpdate, onDelete }) => {
  const filtered = problems.filter((p) => {
    if (filter === "completed") return p.completed;
    if (filter === "due") return p.nextDue && new Date(p.nextDue) <= new Date() && !p.completed;
    if (filter === "overdue") return p.nextDue && new Date(p.nextDue) < new Date() && !p.completed;
    return true;
  });

  if (filtered.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Code className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No problems found</h3>
        <p className="text-gray-500">
          {filter === "all" ? "Add your first problem to get started!" : `No problems match the "${filter}" filter.`}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {filtered.map((p) => (
        <ProblemCard
          key={p._id}
          problem={p}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ProblemList;