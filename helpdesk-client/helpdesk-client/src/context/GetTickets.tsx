import { useQuery } from '@tanstack/react-query';
import { getAllTickets, getTicketsByAgent, getTicketsByUserID } from '../services/ticketServise';
import type { User } from '../types';
 
export const getTickets = (user: User) => {
  return useQuery({
    queryKey: ['tickets', user?.role, user?.id], 
    
    queryFn: async () => {
      if (!user) throw new Error("No user logged in");

      try {
        switch (user.role) {
          case 'admin':
            return await getAllTickets();
          case 'agent':
            return await getTicketsByAgent(user.id);
          case 'customer':
            return await getTicketsByUserID(user.id);
          default:
            throw new Error("Invalid role");
        }
      } catch (error) {
        throw error;
      }
    },
    enabled: !!user?.role,
    retry: 2,
    retryDelay: 1000,
    staleTime: 30000, // Consider data fresh for 30 seconds
  });
};