import { createContext, useReducer, type ReactNode } from "react";
import { type User } from "../types/index";
import { type Ticket  } from "../types/index";
import { getUserFromToken } from "../utils/tokenUtils";

interface State{
    user: User | null, token: string | null, isLoading: boolean
}

/**
 * Security Note: 
 * - Only the TOKEN is stored in localStorage
 * - User data is NEVER stored in localStorage (security risk)
 * - User data is extracted from the token and stored only in memory (state)
 * - On page refresh, user data is re-extracted from the token
 */
const getStoredUser = (): User | null => {
    const token = localStorage.getItem('token');
    if (!token) return null;
    
    const decoded = getUserFromToken(token);
    if (!decoded) return null;
    
    // User data extracted from token - NOT from localStorage
    return {
        id: decoded.id,
        name: decoded.name,
        email: decoded.email,
        role: decoded.role as any
    };
};

const initialState: State = {
    user: getStoredUser(),
    token: localStorage.getItem('token') || null,
    isLoading: false
}
type Action = 

| { type: 'LOGIN', payload: { user: User, token: string } }
| { type: 'LOGOUT' } 

| { type: 'SET_LOADING', payload: boolean };

const authReducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'LOGIN':
            // Only save token to localStorage - user data stays in memory only
            localStorage.setItem('token', action.payload.token);
            return {
                ...state,
                user: action.payload.user, // User stored only in state (memory)
                token: action.payload.token
            };
        case 'LOGOUT':
            // Only remove token from localStorage
            localStorage.removeItem('token');
            return {
                ...state,
                user: null,
                token: null
            };
      
        case 'SET_LOADING':
            return {
                ...state,
                isLoading: action.payload
            };
        default:
            return state;
    }
};

export const GlobalContext = createContext<{ state: State, dispatch: React.Dispatch<Action> } | null>(null);

const GlobalProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);
    return (
        <GlobalContext.Provider value={{ state, dispatch }}>
            {children}
        </GlobalContext.Provider>
    );
};

export default GlobalProvider;
