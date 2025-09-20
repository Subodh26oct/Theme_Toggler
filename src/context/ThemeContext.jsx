import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  // Initialize from localStorage or default to false
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved !== null ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    const root = window.document.documentElement;

    console.log("Theme changing to:", darkMode ? "dark" : "light");
    console.log("HTML classList before:", root.classList.toString());

    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    console.log("HTML classList after:", root.classList.toString());

    // Save to localStorage
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    console.log("Toggle function called! Current darkMode:", darkMode);
    setDarkMode((prevMode) => {
      console.log("Setting darkMode from", prevMode, "to", !prevMode);
      return !prevMode;
    });
  };

  console.log("ThemeProvider render - darkMode:", darkMode); // Debug log

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};
