import axios from 'axios';
import { createContext, useState, useCallback, useMemo } from 'react';
import { toast } from 'react-toastify';

export const DoctorContext = createContext();

// 1. Create a centralized Axios instance for all doctor-related API calls
const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
});

const DoctorContextProvider = (props) => {
    // Initialize token from localStorage only once
    const [dToken, setDToken] = useState(() => localStorage.getItem('dToken') || '');
    const [appointments, setAppointments] = useState([]);
    const [dashData, setDashData] = useState(null); // Use null for "not yet loaded"
    const [profileData, setProfileData] = useState(null);

    // Use an interceptor to automatically add the auth token to every request
    api.interceptors.request.use(config => {
        // We read the token from localStorage here to ensure it's always the latest,
        // especially if it's set in a different browser tab.
        const token = localStorage.getItem('dToken');
        if (token) {
            config.headers.dToken = token;
        }
        return config;
    }, error => Promise.reject(error));

    // 2. Create a single, reusable function to handle all API logic
    const handleApiRequest = useCallback(async (apiCall, onSuccess) => {
        try {
            const { data } = await apiCall();
            if (data.success) {
                if (data.message) toast.success(data.message);
                if (onSuccess) onSuccess(data);
            } else {
                toast.error(data.message || 'An error occurred.');
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message;
            toast.error(errorMessage);
            console.error("API Error:", error);
        }
    }, []);

    // 3. All your functions are now clean, simple, and easy to read
    const getAppointments = useCallback(async () => {
        await handleApiRequest(
            () => api.get('/api/doctor/appointments'),
            (data) => setAppointments(data.appointments.reverse())
        );
    }, [handleApiRequest]);

    const getProfileData = useCallback(async () => {
        await handleApiRequest(
            () => api.get('/api/doctor/profile'),
            (data) => setProfileData(data.profileData)
        );
    }, [handleApiRequest]);

    const getDashData = useCallback(async () => {
        await handleApiRequest(
            () => api.get('/api/doctor/dashboard'),
            (data) => setDashData(data.dashData)
        );
    }, [handleApiRequest]);
    
    const cancelAppointment = useCallback(async (appointmentId) => {
        await handleApiRequest(
            () => api.post('/api/doctor/cancel-appointment', { appointmentId }),
            () => { // On success, refresh the data
                getAppointments();
                getDashData();
            }
        );
    }, [handleApiRequest, getAppointments, getDashData]);

    const completeAppointment = useCallback(async (appointmentId) => {
        await handleApiRequest(
            () => api.post('/api/doctor/complete-appointment', { appointmentId }),
            () => { // On success, refresh the data
                getAppointments();
                getDashData();
            }
        );
    }, [handleApiRequest, getAppointments, getDashData]);

    // 4. useMemo optimizes performance by preventing unnecessary re-renders
    const value = useMemo(() => ({
        dToken,
        setDToken,
        appointments,
        getAppointments,
        cancelAppointment,
        completeAppointment,
        dashData,
        getDashData,
        profileData,
        getProfileData,
    }), [
        dToken, appointments, dashData, profileData,
        getAppointments, cancelAppointment, completeAppointment, getDashData, getProfileData
    ]);

    return (
        <DoctorContext.Provider value={value}>
            {props.children}
        </DoctorContext.Provider>
    );
};

export default DoctorContextProvider;