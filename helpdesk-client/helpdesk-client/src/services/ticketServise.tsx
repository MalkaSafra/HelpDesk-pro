import { api } from "./apiService";
import { type User ,type AuthResponse, type Ticket, type TicketCreate, type CommentCreate, type Status} from "../types/index";

// Ticket service functions

export const getTicketsByUserID = async(userId: Number): Promise<Ticket[]> => {
    const response = await api.get<Ticket[]>(`/tickets`)
    return response.data.filter(ticket => ticket.created_by === userId);
}

export const getTicketsByAgent = async(userId: number): Promise<Ticket[]> => {
    const response = await api.get<Ticket[]>(`/tickets`)
    return response.data.filter(ticket => ticket.assigned_to=== userId);
}

export const createNewTicket = async(ticketData: TicketCreate): Promise<Ticket> => {
    const response = await api.post<Ticket>(`/tickets`, ticketData)
    return response.data;
}

export const getAllTickets = async(): Promise<Ticket[]> => {
    const response = await api.get<Ticket[]>(`/tickets`)
    return response.data;
}

// Delete ticket function
export const deleteTicket = async (ticketId: number): Promise<void> => {
    await api.delete(`/tickets/${ticketId}`);
};

// Also export as an alternative name for testing
export { deleteTicket as removeTicket };

export const createComment = async(ticketId: number, commentText:CommentCreate  ): Promise<Comment> => {
    const response = await api.post<Comment>(`/tickets/${ticketId}/comments`, commentText)
    return response.data;
}

export const getCommentsByTicketId = async(ticketId: number): Promise<Comment[]> => {
    const response = await api.get<Comment[]>(`/tickets/${ticketId}/comments`)
    return response.data;
}
export const updateStatusTicket = async(ticketId: number, statusId:number  ) => {
    const response = await api.patch<Ticket>(`/tickets/${ticketId}`, {status_id: statusId})
    return response.data;
}

export const assignToAgent = async(ticketId: number, agentId:number  ) => {
    const response = await api.patch<Ticket>(`/tickets/${ticketId}`, {assigned_to: agentId})
    return response.data;
}
export const getStatuses = async(): Promise<Status[]> => {
    const response = await api.get<Status[]>(`/statuses`)
    return response.data;
}




