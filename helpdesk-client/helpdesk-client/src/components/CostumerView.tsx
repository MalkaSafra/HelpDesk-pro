import { useContext, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
    Box,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Paper,
    Typography,
    Stack,
    CircularProgress,
    Alert
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import Swal from 'sweetalert2';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createNewTicket } from '../services/ticketServise';
import type { TicketCreate } from '../types';
import { useNavigate } from 'react-router-dom';
import { GlobalContext } from '../context/AuthContext';
import { TicketForm } from './TicketForm';
import Tickets from '../pages/tickets';

const CustomerView = () => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const context = useContext(GlobalContext);

    const { control, handleSubmit, reset } = useForm<TicketCreate>({
        defaultValues: {
            subject: '',
            description: '',
            priority_id: 1,
            status_id: 1
        }
    });

    // Mutation for creating a ticket and refreshing the list
    const mutation = useMutation({
        mutationFn: (newTicket: TicketCreate) => createNewTicket(newTicket),
        onSuccess: () => {
            // Refetches the tickets list automatically
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
            
            Swal.fire({
                icon: 'success',
                title: 'Success!',
                text: 'Ticket created successfully',
                timer: 2000,
                showConfirmButton: false
            });
            handleClose();
            navigate('/dashboard');
        },
        onError: (error) => {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to create the ticket'
            });
        }
    });

    const handleOpen = () => setOpen(true);
    
    const handleClose = () => {
        setOpen(false);
        reset();
    };

    const onSubmit = (data: TicketCreate) => {
        mutation.mutate(data);
    };

    return (
        <Box sx={{ p: 3 }}>
            {/* Header Section */}
            <Paper 
                elevation={3}
                sx={{ 
                    p: 4, 
                    mb: 3, 
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white'
                }}
            >
                <Stack direction="row" alignItems="center" spacing={2}>
                    <ConfirmationNumberIcon sx={{ fontSize: 60 }} />
                    <Box>
                        <Typography variant="h4" fontWeight="bold" gutterBottom>
                            Welcome, {context?.state?.user?.name}!
                        </Typography>
                        <Typography variant="body1" sx={{ opacity: 0.9 }}>
                            Need help? Create a new support ticket and our team will assist you.
                        </Typography>
                    </Box>
                </Stack>
            </Paper>

            {/* Create Button */}
            <Button 
                variant="contained" 
                color="primary"
                startIcon={<AddIcon />}
                onClick={handleOpen}
                size="large"
                sx={{ 
                    py: 1.5,
                    px: 4,
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    boxShadow: 4,
                    mb: 4,
                    '&:hover': {
                        boxShadow: 6,
                        transform: 'translateY(-2px)',
                        transition: 'all 0.3s ease'
                    }
                }}
            >
                Create New Ticket
            </Button>

            {/* Tickets List */}
            <Tickets />

            {/* Dialog */}
            <Dialog 
                open={open} 
                onClose={handleClose}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: 3 }
                }}
            >
                <DialogTitle sx={{ 
                    bgcolor: 'primary.main', 
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '1.5rem'
                }}>
                    Create New Support Ticket
                </DialogTitle>
                <DialogContent sx={{ pt: 3 }}>
                    {mutation.isError && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            Failed to create ticket. Please try again.
                        </Alert>
                    )}
                    <TicketForm 
                        onSubmit={(data) => mutation.mutate(data)} 
                        isSubmitting={mutation.isPending} 
                        submitText="Create Ticket"
                    />
                </DialogContent>
                <DialogActions sx={{ p: 2.5 }}>
                    <Button 
                        onClick={handleClose}
                        disabled={mutation.isPending}
                        sx={{ fontWeight: 'bold' }}
                    >
                        Cancel
                    </Button>
                    <Button 
                        onClick={handleSubmit(onSubmit)}
                        variant="contained"
                        disabled={mutation.isPending}
                        startIcon={mutation.isPending ? <CircularProgress size={20} color="inherit" /> : <AddIcon />}
                        sx={{ fontWeight: 'bold', px: 3 }}
                    >
                        {mutation.isPending ? 'Creating...' : 'Create Ticket'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default CustomerView;