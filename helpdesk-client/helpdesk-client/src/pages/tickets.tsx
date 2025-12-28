import React from 'react';
import {
    Box,
    Typography,
    Card,
    CardContent,
    Chip,
    Container,
    Skeleton,
    Divider,
    IconButton,
    Alert,
    Button,
    Paper
} from '@mui/material';
import {
    ConfirmationNumber as TicketIcon,
    AccessTime as TimeIcon,
    ChevronRight as ArrowIcon,
    MoreVert as MoreIcon,
    ErrorOutline as ErrorIcon,
    Refresh as RefreshIcon,
    FolderOpen as EmptyIcon
} from '@mui/icons-material';
import { GlobalContext } from '../context/AuthContext';
import { useContext } from 'react';
import Loadbtn from '../components/loadBtn';
import { useNavigate } from "react-router-dom";
import { getTickets } from '../context/GetTickets';

interface TicketsProps {
    sortBy?: 'date' | 'priority' | 'status';
    sortOrder?: 'asc' | 'desc';
    filterPriority?: number | 'all';
    filterStatus?: number | 'all';
}

export default function Tickets({ 
    sortBy = 'date', 
    sortOrder = 'desc',
    filterPriority = 'all',
    filterStatus = 'all'
}: TicketsProps = {}) {
    const context = useContext(GlobalContext);
    const navigate = useNavigate();
    const { data: tickets, isLoading, error, refetch, isRefetching } = getTickets(context?.state.user!    );
    
    const getPriorityConfig = (id: number) => {
        if (id >= 3) return { color: "error" as const, label: 'High' };
        if (id === 2) return { color: "warning" as const, label: 'Medium' };
        return { color: "success" as const, label: 'Low' };
    };

    // Filter and Sort tickets
    const filteredAndSortedTickets = React.useMemo(() => {
        if (!tickets) return [];

        let filtered = [...tickets];

        // Apply priority filter
        if (filterPriority !== 'all') {
            filtered = filtered.filter(ticket => ticket.priority_id === filterPriority);
        }

        // Apply status filter
        if (filterStatus !== 'all') {
            filtered = filtered.filter(ticket => ticket.status_id === filterStatus);
        }

        // Apply sorting
        filtered.sort((a, b) => {
            let comparison = 0;

            switch (sortBy) {
                case 'priority':
                    comparison = (a.priority_id || 0) - (b.priority_id || 0);
                    break;
                case 'status':
                    comparison = (a.status_id || 0) - (b.status_id || 0);
                    break;
                case 'date':
                default:
                    const dateA = new Date(a.created_at || 0).getTime();
                    const dateB = new Date(b.created_at || 0).getTime();
                    comparison = dateA - dateB;
                    break;
            }

            return sortOrder === 'asc' ? comparison : -comparison;
        });

        return filtered;
    }, [tickets, filterPriority, filterStatus, sortBy, sortOrder]);

    // Loading State
    if (isLoading) {
        return (
            <Container sx={{ py: 6 }}>
                <Box sx={{ mb: 4 }}>
                    <Skeleton variant="text" width={200} height={40} />
                    <Skeleton variant="text" width={300} height={60} />
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton 
                            key={i} 
                            variant="rounded" 
                            width="30%" 
                            height={200} 
                            sx={{ borderRadius: 4, flexGrow: 1, minWidth: 280 }} 
                        />
                    ))}
                </Box>
            </Container>
        );
    }

    // Error State
    if (error) {
        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Paper 
                    elevation={3} 
                    sx={{ 
                        p: 6, 
                        textAlign: 'center',
                        borderRadius: 3,
                        bgcolor: '#fff5f5'
                    }}
                >
                    <ErrorIcon sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
                    <Typography variant="h5" fontWeight="bold" color="error.main" gutterBottom>
                        Failed to Load Tickets
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        {error instanceof Error ? error.message : 'An unexpected error occurred'}
                    </Typography>
                    <Button 
                        variant="contained" 
                        color="error"
                        startIcon={<RefreshIcon />}
                        onClick={() => refetch()}
                        disabled={isRefetching}
                        size="large"
                        sx={{ fontWeight: 'bold' }}
                    >
                        {isRefetching ? 'Refreshing...' : 'Try Again'}
                    </Button>
                </Paper>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 6 }}>
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 1.2 }}>
                        Management
                    </Typography>
                    <Typography variant="h4" fontWeight="900" sx={{ color: '#1e293b' }}>
                        My Support Tickets
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        Showing {filteredAndSortedTickets.length} of {tickets?.length || 0} tickets
                        {(filterPriority !== 'all' || filterStatus !== 'all' || sortBy !== 'date') && (
                            <Chip 
                                label="Filtered/Sorted" 
                                size="small" 
                                color="primary" 
                                sx={{ ml: 1 }}
                            />
                        )}
                    </Typography>
                </Box>
                <TicketIcon sx={{ fontSize: 40, color: 'primary.light', opacity: 0.5 }} />
            </Box>

            <Box sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 3,
                justifyContent: 'flex-start'
            }}>
                {filteredAndSortedTickets && filteredAndSortedTickets.length > 0 ? (
                    filteredAndSortedTickets.map((ticket) => {
                        const priority = getPriorityConfig(ticket.priority_id || 0);
                        return (
                            <Card
                                key={ticket.id}
                                sx={{
                                    flex: { xs: '1 1 100%', md: '1 1 calc(50% - 24px)', lg: '1 1 calc(33.333% - 24px)' },
                                    borderRadius: 4,
                                    border: '1px solid #e2e8f0',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: '0 12px 24px -10px rgba(0,0,0,0.1)',
                                        borderColor: 'primary.main',
                                        transform: 'translateY(-2px)'
                                    }
                                }}
                            >
                                <CardContent sx={{ p: 3 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                        <Chip 
                                            label={priority.label} 
                                            size="small" 
                                            color={priority.color}
                                            sx={{ fontWeight: 700, borderRadius: 1.5 }} 
                                        />
                                        <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 700 }}>
                                            #{ticket.id}
                                        </Typography>
                                    </Box>

                                    <Typography variant="h6" fontWeight="700" sx={{ mb: 1, color: '#334155', minHeight: '3rem', lineHeight: 1.3 }}>
                                        {ticket.subject}
                                    </Typography>

                                    <Typography variant="body2" sx={{ 
                                        color: '#64748b', 
                                        mb: 3,
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden'
                                    }}>
                                        {ticket.description}
                                    </Typography>

                                    <Divider sx={{ my: 2, opacity: 0.6 }} />

                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <TimeIcon sx={{ fontSize: 16, color: 'text.disabled' }} />
                                            <Typography variant="caption" color="text.disabled">
                                                Active
                                            </Typography>
                                        </Box>
                                        
                                        <Loadbtn 
                                            onClick={() => navigate("/ticket/" + ticket.id)}
                                            sx={{ 
                                                minWidth: 'auto',
                                                p: 1,
                                                borderRadius: 2,
                                                backgroundColor: '#f1f5f9',
                                                color: 'primary.main',
                                                '&:hover': { backgroundColor: 'primary.main', color: 'white' }
                                            }}
                                        >
                                            view details
                                        </Loadbtn>
                                    </Box>
                                </CardContent>
                            </Card>
                        );
                    })
                ) : (
                    <Paper 
                        elevation={2}
                        sx={{ 
                            width: '100%', 
                            textAlign: 'center', 
                            py: 10, 
                            bgcolor: '#f8fafc', 
                            borderRadius: 4,
                            border: '2px dashed #cbd5e1'
                        }}
                    >
                        <EmptyIcon sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
                        <Typography variant="h6" fontWeight="bold" color="text.secondary" gutterBottom>
                            No Tickets Found
                        </Typography>
                        <Typography variant="body2" color="text.disabled" sx={{ mb: 3 }}>
                            {(filterPriority !== 'all' || filterStatus !== 'all')
                                ? "No tickets match your current filters. Try adjusting your filter settings in the sidebar."
                                : context?.state?.user?.role === 'customer' 
                                    ? "You haven't created any tickets yet. Create one to get started!"
                                    : "There are no tickets assigned to you at the moment."}
                        </Typography>
                        {context?.state?.user?.role === 'customer' && (filterPriority === 'all' && filterStatus === 'all') && (
                            <Button 
                                variant="contained" 
                                color="primary"
                                onClick={() => navigate('/new-ticket')}
                                sx={{ fontWeight: 'bold' }}
                            >
                                Create Your First Ticket
                            </Button>
                        )}
                    </Paper>
                )}
            </Box>
        </Container>
    );
}