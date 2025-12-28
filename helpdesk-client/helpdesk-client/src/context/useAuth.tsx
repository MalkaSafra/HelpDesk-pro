import {  useNavigate } from "react-router-dom";
import { login, register } from "../services/authService";
import type { AuthResponse } from "../types";
import { GlobalContext } from "./AuthContext";
import { useContext } from "react";
import Swal from "sweetalert2";

export const useAuth = () => {

    const context = useContext(GlobalContext);

    const navigate = useNavigate();

    if (!context) {
        throw new Error("useAuth must be used within a GlobalProvider");
    }

    const loginUse = async (email: string, password: string) => {

        context?.dispatch({ type: 'SET_LOADING', payload: true });
        try {
            const data: AuthResponse = await login(email, password);
            // Token is saved in AuthContext reducer - no need to save it here
            context?.dispatch({ type: 'LOGIN', payload: { user: data.user, token: data.token } });
            navigate("/dashboard");
        }
        catch (error: any) {
            if (error.response && error.response.status == 401) {
                Swal.fire("email or password invalid");
            
            }
        }
        finally {
            context?.dispatch({ type: 'SET_LOADING', payload: false });
        }
    }

    const registerUse = async (name: string, email: string, password: string) => {
        context?.dispatch({ type: 'SET_LOADING', payload: true });
        try {
            await register(name, email, password);
            loginUse(email, password);
            navigate("/dashboard");
        }
        catch (error: any) {
            if (error.response && error.response.status == 409) {
                Swal.fire("User with this email already exists");
                navigate("/login");
            }
            else if (error.response && error.response.status == 400) {
                throw new Error("Bad request");
            }
            else {
                throw new Error("An error occurred");
            }
        }
        finally {
            context?.dispatch({ type: 'SET_LOADING', payload: false });
        }
    }

    const logoutUse = () => {
        context?.dispatch({ type: 'LOGOUT' });
       
        navigate("/login");
    }
    return { loginUse, registerUse, logoutUse };
}