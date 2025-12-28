import { Box } from '@mui/material';
import AdminView from '../components/AdminView';
import AgentView from '../components/AgentView';
import CustomerView from '../components/CostumerView';
import { GlobalContext } from '../context/AuthContext';
import { useContext } from 'react';

export default function Dashboard() {
    const context = useContext(GlobalContext);
    const user = context?.state?.user?.role;

    return (
        <Box>
            {user === 'admin' && <AdminView />}
            {user === 'agent' && <AgentView />}
            {user === 'customer' && <CustomerView />}
        </Box>
    );
}