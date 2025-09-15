import React, { useState, useEffect } from "react";
import { Code, BarChart3 } from "lucide-react";
import AddProblemForm from "./components/AddProblemForm";
import ProblemList from "./components/ProblemList";
import FilterTabs from "./components/FilterTabs";
import SummaryStats from "./components/SummaryStats";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [problems, setProblems] = useState([]);
  const [filter, setFilter] = useState("all");

  // Fetch all problems
  useEffect(() => {
    const fetchProblems = async () => {
      const res = await fetch(`${API_URL}/problems`);
      const data = await res.json();
      setProblems(data);
    };
    fetchProblems();
  }, []);

  // Add problem
  const addProblem = async (problem) => {
    const res = await fetch(`${API_URL}/problems`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(problem),
    });
    const newProblem = await res.json();
    setProblems([newProblem, ...problems]);
  };

  // Update problem
  const updateProblem = async (id, updates) => {
    const res = await fetch(`${API_URL}/problems/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    const updated = await res.json();
    setProblems(problems.map((p) => (p._id === id ? updated : p)));
  };

  // Delete problem
  const deleteProblem = async (id) => {
    await fetch(`${API_URL}/problems/${id}`, { method: "DELETE" });
    setProblems(problems.filter((p) => p._id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg">
              <Code className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              DSA Problem Tracker
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Master data structures and algorithms with spaced repetition. Track your progress, 
            schedule practice sessions, and conquer coding interviews.
          </p>
        </div>

        <AddProblemForm onAdd={addProblem} />
        <FilterTabs filter={filter} setFilter={setFilter} problems={problems} />
        <ProblemList
          problems={problems}
          filter={filter}
          onUpdate={updateProblem}
          onDelete={deleteProblem}
        />
        <SummaryStats problems={problems} />
      </div>
    </div>
  );
}

export default App;