import { createUser, getAllUsers, getUserById } from "../services/usersSErvice";
import { useQuery } from "@tanstack/react-query";
import type { CreateUserAdmin, User } from "../types";

export const getUsers = (user:User) => {
    if (!user) throw new Error("No user logged in");
    if (user.role !== "admin") throw new Error("Only admins can access users");
  return useQuery({
    queryKey: ['users'],
    queryFn: getAllUsers,
  });
};

export const getUser = (user:User,id:number) => {

    if (!user) throw new Error("No user logged in");
    if (user.role !== "admin") throw new Error("Only admins can access users");
  return useQuery({
    queryKey: ['users'],
    queryFn: getUserById.bind(null,id),
  });
};

export const postUser = async (user:CreateUserAdmin) => {
    return await createUser(user);
}