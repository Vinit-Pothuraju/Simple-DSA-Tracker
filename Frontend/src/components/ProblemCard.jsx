import React from "react";
import { CheckCircle, Clock, ExternalLink, Target, Trash2, Zap } from "lucide-react";

const ProblemCard = ({ problem, onUpdate, onDelete }) => {
  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case "easy": return "bg-green-100 text-green-800 border-green-200";
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "hard": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const markPracticed = () => {
    onUpdate(problem._id, {
      practiceCount: problem.practiceCount + 1,
      lastPracticed: new Date(),
      nextDue: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    });
  };

  const markCompleted = () => {
    onUpdate(problem._id, { completed: true });
  };

  const isOverdue = problem.nextDue && new Date(problem.nextDue) < new Date() && !problem.completed;
  const isDue = problem.nextDue && new Date(problem.nextDue) <= new Date() && !problem.completed;

  return (
    <div className={`bg-white rounded-xl shadow-lg border-2 p-6 transition-all duration-200 hover:shadow-xl ${
      isOverdue ? "border-red-200 bg-red-50" : 
      isDue ? "border-yellow-200 bg-yellow-50" : 
      problem.completed ? "border-green-200 bg-green-50" : "border-gray-200"
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <a
              href={problem.url}
              target="_blank"
              rel="noreferrer"
              className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-200 flex items-center gap-2"
            >
              {problem.title}
              <ExternalLink className="w-4 h-4" />
            </a>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(problem.difficulty || 'medium')}`}>
              {problem.difficulty || 'medium'}
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Target className="w-4 h-4" />
              <span>Practices: {problem.practiceCount || 0}</span>
            </div>
            <div className="flex items-center gap-1">
              {problem.completed ? (
                <>
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-green-600 font-medium">Completed</span>
                </>
              ) : isOverdue ? (
                <>
                  <Clock className="w-4 h-4 text-red-600" />
                  <span className="text-red-600 font-medium">Overdue</span>
                </>
              ) : isDue ? (
                <>
                  <Clock className="w-4 h-4 text-yellow-600" />
                  <span className="text-yellow-600 font-medium">Due Today</span>
                </>
              ) : (
                <>
                  <Clock className="w-4 h-4" />
                  <span>Pending</span>
                </>
              )}
            </div>
          </div>
          
          {problem.lastPracticed && (
            <div className="mt-2 text-xs text-gray-500">
              Last practiced: {new Date(problem.lastPracticed).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={markPracticed}
          className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 flex items-center gap-2 text-sm font-medium shadow-md hover:shadow-lg"
        >
          <Zap className="w-4 h-4" />
          Practice
        </button>
        
        {!problem.completed && (
          <button
            onClick={markCompleted}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 flex items-center gap-2 text-sm font-medium shadow-md hover:shadow-lg"
          >
            <CheckCircle className="w-4 h-4" />
            Complete
          </button>
        )}
        
        <button
          onClick={() => onDelete(problem._id)}
          className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-red-600 hover:to-pink-600 transition-all duration-200 flex items-center gap-2 text-sm font-medium shadow-md hover:shadow-lg"
        >
          <Trash2 className="w-4 h-4" />
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProblemCard;