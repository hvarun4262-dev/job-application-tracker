
import { useEffect, useState } from "react";

function useLocalStorage(key, initialValue) {

  // Load previously saved data when the hook initializes.
  const [value, setValue] = useState(() => {
    try {
      const savedValue = window.localStorage.getItem(key);

      // No saved data? Use the initial value.
      if (savedValue === null) {
        return initialValue;
      }

      const parsedValue = JSON.parse(savedValue);

      // Our application records must be an array.
      return Array.isArray(parsedValue)
        ? parsedValue
        : initialValue;

    } catch (error) {
      console.error("Error loading localStorage:", error);

      return initialValue;
    }
  });

  // Save data whenever the state changes.
  useEffect(() => {
    try {
      window.localStorage.setItem(
        key,
        JSON.stringify(value)
      );

    } catch (error) {
      console.error("Error saving localStorage:", error);
    }

  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
