import axios from "axios";

const baseURL = "http://127.0.0.1:8000"; // Define your base URL

const axiosInstance = axios.create({
    baseURL,
    headers: { 'Content-Type': 'application/json' }
});

const api = {
    getData: async (gate:any) => {
        try {
            const response = await axiosInstance.get(`/${gate}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    
    postData: async (gate:any, form:any) => {
        try {
            const response = await axiosInstance.post(`/${gate}`, form);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    
    putData: async (gate:any, form:any) => {
        try {
            const response = await axiosInstance.put(`/${gate}`, form);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    
    deleteData: async (gate:any) => {
        try {
            const response = await axiosInstance.delete(`/${gate}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};

export default api;