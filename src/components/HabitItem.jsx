import { useState } from "react";
import { useHabit } from "../context/HabitContext";

const HabitItem = ({ habit }) => {
  const { toggleHabit, deleteHabit, updateHabit, getStreak } = useHabit();

  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState(habit);

  const today = new Date().toISOString().split("T")[0];
  const isDoneToday = habit.completedDates.includes(today);
  const streak = getStreak(habit.completedDates);

  const handleSave = () => {
    updateHabit(habit.id, editData);
    setEditing(false);
  };

  const goalLabel = `${habit.goalValue || 0} ${(habit.unit || "mins").toLowerCase()}`;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 space-y-3">
      {editing ? (
        <div className="space-y-3">
          <input
            value={editData.name}
            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="px-4 py-1.5 bg-indigo-600 text-white text-sm rounded-lg font-semibold"
            >
              Save
            </button>
            <button
              onClick={() => {
                setEditData(habit);
                setEditing(false);
              }}
              className="px-4 py-1.5 bg-gray-200 text-gray-700 text-sm rounded-lg font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Tags & Streak */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <span className="text-xs font-bold text-indigo-500 tracking-wide uppercase">
                {habit.category}
              </span>
              <span className="text-xs font-bold text-amber-500 tracking-wide uppercase">
                {habit.priority}
              </span>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-gray-800">{streak}</span>
              <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
                Streak
              </p>
            </div>
          </div>

          {/* Name */}
          <h3 className="text-lg font-bold text-gray-800">{habit.name}</h3>

          {/* Motivation */}
          {habit.motivation && (
            <p className="text-sm text-gray-500 bg-gray-50 rounded-lg px-3 py-2">
              {habit.motivation}
            </p>
          )}

          {/* Goal & Actions */}
          <div className="flex items-end justify-between pt-1">
            <div>
              <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">
                Goal
              </p>
              <p className="text-sm font-semibold text-gray-800">{goalLabel}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setEditing(true)}
                className="text-sm text-gray-500 font-semibold hover:text-indigo-600"
              >
                Edit
              </button>
              <button
                onClick={() => deleteHabit(habit.id)}
                className="text-sm text-gray-500 font-semibold hover:text-red-500"
              >
                Delete
              </button>
              <button
                onClick={() => toggleHabit(habit.id)}
                className={`text-sm font-semibold px-4 py-1.5 rounded-lg ${
                  isDoneToday
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
                }`}
              >
                {isDoneToday ? "Done ✓" : "Completed"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default HabitItem;
