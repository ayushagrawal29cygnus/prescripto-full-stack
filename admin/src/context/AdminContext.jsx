import axios from "axios";
import { createContext, useState, useCallback, useMemo } from "react";
import { toast } from "react-toastify";

export const AdminContext = createContext();

// 1. Create a centralized Axios instance
const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
});

const AdminContextProvider = (props) => {
    const [aToken, setAToken] = useState(() => localStorage.getItem('aToken') || '');
    const [appointments, setAppointments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [dashData, setDashData] = useState(null); // Use null for initial state

    // Add a request interceptor to include the token in all requests
    api.interceptors.request.use(config => {
        if (aToken) {
            config.headers.aToken = aToken;
        }
        return config;
    }, error => {
        return Promise.reject(error);
    });

    // 2. Create a reusable hook to handle API calls, loading, and errors
    const useApiHandler = () => {
        return useCallback(async (apiCall, onSuccess) => {
            try {
                const { data } = await apiCall();
                if (data.success) {
                    if (data.message) {
                        toast.success(data.message);
                    }
                    if (onSuccess) {
                        onSuccess(data);
                    }
                } else {
                    toast.error(data.message || "An unknown error occurred.");
                }
            } catch (error) {
                const errorMessage = error.response?.data?.message || error.message;
                toast.error(errorMessage);
                console.error("API Error:", error);
            }
        }, []); // Empty dependency array as it's a generic handler
    };

    const handleApiRequest = useApiHandler();

    // 3. Simplify all functions using the API handler
    const getAllDoctors = useCallback(async () => {
        await handleApiRequest(
            () => api.get('/api/admin/all-doctors'),
            (data) => setDoctors(data.doctors)
        );
    }, [handleApiRequest]);

    const changeAvailability = useCallback(async (docId) => {
        await handleApiRequest(
            () => api.post('/api/admin/change-availability', { docId }),
            () => getAllDoctors() // Refresh doctor list on success
        );
    }, [handleApiRequest, getAllDoctors]);

    const getAllAppointments = useCallback(async () => {
        await handleApiRequest(
            () => api.get('/api/admin/appointments'),
            (data) => setAppointments(data.appointments.reverse())
        );
    }, [handleApiRequest]);

    const cancelAppointment = useCallback(async (appointmentId) => {
        await handleApiRequest(
            () => api.post('/api/admin/cancel-appointment', { appointmentId }),
            () => getAllAppointments() // Refresh appointment list on success
        );
    }, [handleApiRequest, getAllAppointments]);

    const getDashData = useCallback(async () => {
        await handleApiRequest(
            () => api.get('/api/admin/dashboard'),
            (data) => setDashData(data.dashData)
        );
    }, [handleApiRequest]);

    // 4. Use useMemo for the context value to prevent re-renders
    const value = useMemo(() => ({
        aToken,
        setAToken,
        doctors,
        getAllDoctors,
        changeAvailability,
        appointments,
        getAllAppointments,
        cancelAppointment,
        dashData,
        getDashData,
    }), [
        aToken, doctors, appointments, dashData,
        getAllDoctors, changeAvailability, getAllAppointments, cancelAppointment, getDashData
    ]);

    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    );
};

export default AdminContextProvider;