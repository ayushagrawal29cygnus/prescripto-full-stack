import { createContext, useCallback, useMemo } from "react";

export const AppContext = createContext();

// 1. A single helper function to handle all date parsing and validation.
// This function lives outside the component since it doesn't depend on any props or state.
const parseDateString = (dateString) => {
    if (!dateString || typeof dateString !== 'string') return null;
    const parts = dateString.split('_');
    if (parts.length !== 3) return null;

    // Create a date object: YYYY, MM (0-indexed), DD
    const date = new Date(parts[2], parts[1] - 1, parts[0]);

    // Check if the created date is valid (e.g., avoids "32_01_2024")
    if (isNaN(date.getTime())) return null;

    return date;
};

const AppContextProvider = (props) => {
    const currency = import.meta.env.VITE_CURRENCY;
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const slotDateFormat = useCallback((slotDate) => {
        // 2. Use the helper function
        const date = parseDateString(slotDate);
        if (!date) return "Invalid Date";

        return new Intl.DateTimeFormat('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        }).format(date);
    }, []);

    const calculateAge = useCallback((dob) => {
        // 3. Use the same helper function
        const birthDate = parseDateString(dob);
        if (!birthDate) return "Invalid DOB";

        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDifference = today.getMonth() - birthDate.getMonth();

        if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        return age;
    }, []);

    const value = useMemo(() => ({
        backendUrl,
        currency,
        slotDateFormat,
        calculateAge,
    }), [backendUrl, currency, slotDateFormat, calculateAge]);

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};

export default AppContextProvider;