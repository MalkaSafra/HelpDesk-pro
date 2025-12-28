import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import {
    Box,
    Card,
    CardContent,
    TextField,
    Button,
    Typography,
   
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Swal from 'sweetalert2';
import { useTickets } from '../context/useTicket';
import type { TicketCreate } from '../types';
import { TicketForm } from '../components/TicketForm';

const NewTicket = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient(); 
    const { addTicket } = useTickets(); 

    const {  reset } = useForm<TicketCreate>({
        defaultValues: {
            subject: '',
            description: '',
            priority_id: 1,
            status_id: 1
        }
    });

   
    const mutation = useMutation({
        mutationFn: (newTicket: TicketCreate) => addTicket(newTicket),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
            
            Swal.fire({
                icon: 'success',
                title: 'Success!',
                text: 'The ticket was created successfully',
                timer: 1500,
                showConfirmButton: false
            });
            
            reset();
            navigate('/dashboard');
        },
        onError: () => {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Could not create the ticket'
            });
        }
    });

    const onSubmit = (data: TicketCreate) => {
        mutation.mutate(data); 
    };

    return (
        <Box sx={{ p: 3, bgcolor: '#f4f7fe', minHeight: '100vh' }}>
            <Card sx={{ maxWidth: 800, mx: 'auto', borderRadius: 4, boxShadow: '0 8px 24px rgba(0,0,0,0.05)' }}>
                <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#1A2027' }}>
                            Create New Ticket
                        </Typography>
                        <Button
                            variant="text"
                            startIcon={<ArrowBackIcon />}
                            onClick={() => navigate('/dashboard')}
                            sx={{ color: 'text.secondary' }}
                        >
                            Back to Dashboard
                        </Button>
                    </Box>

                   <CardContent>
    <Typography variant="h5">Create New Ticket</Typography>
    <TicketForm 
        onSubmit={(data) => mutation.mutate(data)} 
        isSubmitting={mutation.isPending} 
    />
</CardContent>
                </CardContent>
            </Card>
        </Box>
    );
};

export default NewTicket;