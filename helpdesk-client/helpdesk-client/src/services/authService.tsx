import { api } from "./apiService";
import { type User ,type AuthResponse} from "../types/index";


export const login = async(email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>("/auth/login", { email, password });
    return response.data;
};

export const register = async(name: string, email: string, password: string) => 
    api.post<any>("/auth/register", { name, email, password });

export const getCurrentUser = async() => 
    api.get<User>("/auth/me");

