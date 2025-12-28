import {api} from "./apiService";
import { type CreateUserAdmin, type User } from "../types/index";

export const getAllUsers = async(): Promise<User[]> => {
    const response = await api.get<User[]>(`/users`)
    return response.data;
}

export const getUserById = async (id: number): Promise<User> => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
}

export const createUser = async (user: CreateUserAdmin): Promise<User> => {
    const response = await api.post<User>(`/users`, user);
    return response.data;
}