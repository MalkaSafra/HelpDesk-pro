import { useMutation, useQueryClient } from "@tanstack/react-query";
import { 
    createNewTicket, 
    createComment, 
    assignToAgent,
    deleteTicket,
    updateStatusTicket,
    getStatuses
} from "../services/ticketServise";
import { getAllUsers } from "../services/usersSErvice";
import type { Status, TicketCreate, User } from "../types";

export const useTickets = () => {
    const queryClient = useQueryClient();

    // Mutation for adding a new ticket
    const addTicketMutation = useMutation({
        mutationFn: (ticket: TicketCreate) => createNewTicket(ticket),
        onSuccess: () => {
            // Automatically refreshes the 'tickets' query key in GetTickets.tsx
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
        },
    });
    const deleteTicketMutation = useMutation({
        mutationFn: (ticketId: number) => deleteTicket(ticketId),
        onSuccess: () => {
            // Automatically refreshes the 'tickets' query key in GetTickets.tsx
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
        },
    });

    // Mutation for adding a comment
    const addCommentMutation = useMutation({
        mutationFn: ({ ticketId, content }: { ticketId: string; content: string }) => 
            createComment(parseInt(ticketId), { content }),
        onSuccess: (_, variables) => {
            // Refreshes comments for this specific ticket
            queryClient.invalidateQueries({ queryKey: ['comments', variables.ticketId] });
        },
    });

    // Mutation for assigning a ticket
    const assignTicketMutation = useMutation({
        mutationFn: ({ ticketId, agentId }: { ticketId: number; agentId: number }) => 
            assignToAgent(ticketId, agentId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
        },
    });
       const changeStatusMutation = useMutation({
        mutationFn: ({ ticketId, statusId }: { ticketId: number; statusId: number }) => 
            updateStatusTicket(ticketId, statusId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
        },
    });

    // Function to fetch agents (can stay as a regular async function or be converted to useQuery)
    const getAgents = async (): Promise<User[] | undefined> => {
        const users = await getAllUsers();
        return users.filter(user => user.role === "agent");
    };
      const getStatus = async (): Promise<Status[] | undefined> => {
        const statuses = await getStatuses();
        return statuses;
    };

    return {
        // Expose the mutate functions
        addTicket: addTicketMutation.mutateAsync,
        addComment: addCommentMutation.mutateAsync,
        assignTicket: assignTicketMutation.mutateAsync,
        deleteTicket: deleteTicketMutation.mutateAsync,
        getAgents,
        getStatus,
        changeStatus: changeStatusMutation.mutateAsync,
        // Loading states for UI feedback
        isAddingTicket: addTicketMutation.isPending,
        isAddingComment: addCommentMutation.isPending,
        isAssigning: assignTicketMutation.isPending,
        isDeletingTicket: deleteTicketMutation.isPending
    };
};