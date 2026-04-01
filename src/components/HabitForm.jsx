import { useForm } from "react-hook-form";
import { useHabit } from "../context/HabitContext";

const HabitForm = () => {
  const { addHabit } = useHabit();

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      name: "",
      goalValue: 0,
      unit: "Minutes",
      startDate: new Date().toISOString().split("T")[0],
      category: "Mindset",
      motivation: "",
      priority: "Medium",
    },
  });

  const onCommit = (values) => {
    const payload = {
      ...values,
      id: crypto.randomUUID(),
      completed: false,
    };

    addHabit(payload);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onCommit)}
    >

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Habit Name
        </label>
        <input
          {...register("name")}
          placeholder="e.g. Morning Exercise"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      <div className="flex gap-4 mt-2">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Daily Goal
          </label>
          <input
            type="number"
            {...register("goalValue")}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Unit
          </label>
          <select
            {...register("unit")}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option>Minutes</option>
            <option>Pages</option>
            <option>Reps</option>
            <option>Liters</option>
          </select>
        </div>
      </div>

      <div className="flex gap-4 mt-2">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Start Date
          </label>
          <input
            type="date"
            {...register("startDate")}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Category
          </label>
          <select
            {...register("category")}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option>Mindset</option>
            <option>Health</option>
            <option>Focus</option>
            <option>Growth</option>
          </select>
        </div>
      </div>

      <div className="mt-2">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Motivation
        </label>
        <textarea
          {...register("motivation")}
          placeholder="Why is this important to you?"
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      <div className="mt-2">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Priority Level
        </label>
        <div className="flex gap-6">
          {["Low", "Medium", "High"].map((level) => (
            <label
              key={level}
              className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
            >
              <input
                type="radio"
                value={level}
                {...register("priority")}
                className="accent-indigo-600"
              />
              {level}
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors cursor-pointer"
      >
        Create Habit
      </button>
    </form>
  );
};

export default HabitForm;
