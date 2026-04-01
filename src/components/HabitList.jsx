import { useHabit } from "../context/HabitContext";
import HabitItem from "./HabitItem";

const HabitList = () => {
  const { habits, showAll, setShowAll } = useHabit();

  if (habits.length === 0) {
    return (
      <div className="max-w-md mx-auto mt-6 px-4 pb-20 space-y-6">
        <div className="border border-gray-300 p-6 bg-gray-100 rounded-xl">
          <h2 className="text-lg font-bold text-gray-800 mt-1 text-center">
            No habits yet.
          </h2>
          <p className="text-sm text-gray-600 text-center">Start your journey by adding a new habit above.</p>
        </div>
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  const completedToday = habits.filter((h) =>
    h.completedDates.includes(today),
  ).length;

  const progressPercent =
    habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  const topCategory = habits.reduce((acc, h) => {
    acc[h.category] = (acc[h.category] || 0) + 1;
    return acc;
  }, {});

  const mainFocus = Object.keys(topCategory).reduce((a, b) =>
    topCategory[a] >= topCategory[b] ? a : b,
  );

  const highPriorityCount = habits.filter((h) => h.priority === "High").length;

  const visibleHabits = showAll ? habits : habits.slice(0, 3);

  const progressMessage =
    completedToday === habits.length
      ? "All caught up!"
      : `${habits.length - completedToday} habits remaining`;

  return (
      <div className="max-w-md mx-auto mt-6 px-4 pb-20 space-y-6">
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 space-y-4">
          <div className="flex items-start justify-between">
            <div>
            <p className="text-xs font-bold text-indigo-500 tracking-widest uppercase">
              Daily Progress
            </p>
            <h2 className="text-xl font-bold text-gray-800 mt-1">
              {progressMessage}
            </h2>
          </div>
          <span className="text-indigo-500 font-bold text-lg">
            {completedToday} / {habits.length}
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex gap-8">
          <div>
            <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">
              Focus
            </p>
            <p className="text-sm font-semibold text-gray-800">{mainFocus}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">
              Priority
            </p>
            <p className="text-sm font-semibold text-gray-800">
              {highPriorityCount} High Tasks
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-gray-400 tracking-widest uppercase mb-3">
          Your Routine
        </h3>
        <div className="space-y-3">
          {visibleHabits.map((habit) => (
            <HabitItem key={habit.id} habit={habit} />
          ))}
        </div>

        {habits.length > 3 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="w-full mt-3 text-sm text-indigo-600 font-semibold hover:underline"
          >
            {showAll ? "Show Less" : `Show All (${habits.length})`}
          </button>
        )}
      </div>
    </div>
  );

};

export default HabitList;
