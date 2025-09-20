import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { darkMode, toggleDarkMode } = useTheme();

  console.log("ThemeToggle render - darkMode:", darkMode); // Debug log

  const handleClick = () => {
    console.log("ThemeToggle button clicked! Current darkMode:", darkMode);
    toggleDarkMode();
  };

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {darkMode ? "Dark" : "Light"}
      </span>
      <button
        onClick={handleClick}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
          darkMode ? "bg-blue-600" : "bg-gray-300"
        }`}
        role="switch"
        aria-checked={darkMode}
        aria-label="Toggle theme"
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white shadow transform transition-transform duration-300 ${
            darkMode ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
};

export default ThemeToggle;
