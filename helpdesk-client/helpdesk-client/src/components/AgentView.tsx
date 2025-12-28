import { useContext, useState, useMemo } from 'react';
import {
    Box,
    Typography,
    Container,
    Paper,
    Stack,
    Chip,
    CircularProgress,
    Alert,
    Button,
    Card,
    CardContent,
    Divider,
    Drawer,
    FormControl,
    Select,
    MenuItem,
    Accordion,
    AccordionSummary,
    AccordionDetails
} from '@mui/material';
import {
    Assignment as AssignmentIcon,
    ErrorOutline as ErrorIcon,
    Refresh as RefreshIcon,
    FolderOpen as EmptyIcon,
    CheckCircle as CompleteIcon,
    PendingActions as PendingIcon,
    FilterList as FilterListIcon,
    Sort as SortIcon,
    ExpandMore as ExpandMoreIcon
} from '@mui/icons-material';
import { GlobalContext } from '../context/AuthContext';
import { getTickets } from '../context/GetTickets';
import { useNavigate } from 'react-router-dom';
import Loadbtn from './loadBtn';

const drawerWidth = 260;

export default function AgentView() {   
    const context = useContext(GlobalContext);
    const navigate = useNavigate();
    const { data: tickets, isLoading, error, refetch, isRefetching } = getTickets(context?.state.user!);

    // Filtering and Sorting State
    const [sortBy, setSortBy] = useState<'date' | 'priority' | 'status'>('date');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
    const [filterPriority, setFilterPriority] = useState<number | 'all'>('all');
    const [filterStatus, setFilterStatus] = useState<number | 'all'>('all');

    const getPriorityConfig = (id: number) => {
        if (id >= 3) return { color: "error" as const, label: 'High' };
        if (id === 2) return { color: "warning" as const, label: 'Medium' };
        return { color: "success" as const, label: 'Low' };
    };

    const getStatusColor = (statusId: number) => {
        if (statusId === 1) return 'info';
        if (statusId === 2) return 'warning';
        if (statusId === 3) return 'success';
        return 'default';
    };

    // Filter and Sort tickets
    const filteredAndSortedTickets = useMemo(() => {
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
            <Container maxWidth="lg" sx={{ py: 8 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                    <CircularProgress size={60} thickness={4} />
                    <Typography variant="h6" color="text.secondary">
                        Loading your assigned tickets...
                    </Typography>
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

    // Empty State - show if no tickets at all
    if (!tickets || tickets.length === 0) {
        return (
            <Container maxWidth="md" sx={{ py: 10 }}>
                <Paper 
                    elevation={2}
                    sx={{ 
                        p: 8, 
                        textAlign: 'center',
                        borderRadius: 3,
                        bgcolor: '#f8fafc',
                        border: '2px dashed #cbd5e1'
                    }}
                >
                    <EmptyIcon sx={{ fontSize: 100, color: 'text.disabled', mb: 2 }} />
                    <Typography variant="h5" fontWeight="bold" color="text.secondary" gutterBottom>
                        No Assigned Tickets
                    </Typography>
                    <Typography variant="body1" color="text.disabled" sx={{ mb: 3 }}>
                        You don't have any tickets assigned to you at the moment.
                        Check back later or contact your administrator.
                    </Typography>
                    <Button 
                        variant="outlined"
                        startIcon={<RefreshIcon />}
                        onClick={() => refetch()}
                        disabled={isRefetching}
                        sx={{ fontWeight: 'bold' }}
                    >
                        {isRefetching ? 'Refreshing...' : 'Refresh'}
                    </Button>
                </Paper>
            </Container>
        );
    }

    // Calculate stats
    const pendingTickets = filteredAndSortedTickets.filter(t => t.status_id === 1).length;
    const inProgressTickets = filteredAndSortedTickets.filter(t => t.status_id === 2).length;
    const completedTickets = filteredAndSortedTickets.filter(t => t.status_id === 3).length;

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f7fa' }}>
            {/* Sidebar */}
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    [`& .MuiDrawer-paper`]: { 
                        width: drawerWidth, 
                        boxSizing: 'border-box',
                        backgroundColor: '#1976d2',
                        color: 'white',
                        borderRight: 'none'
                    },
                }}
            >
                <Box sx={{ overflow: 'auto' }}>
                    <Box sx={{ p: 3, textAlign: 'center', backgroundColor: '#1565c0' }}>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'white' }}>
                            Agent Panel
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            My Assigned Tickets
                        </Typography>
                    </Box>
                    <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.12)' }} />

                    {/* Filter and Sort Section */}
                    <Box sx={{ px: 1, mt: 2 }}>
                        {/* Sort Accordion */}
                        <Accordion 
                            sx={{ 
                                bgcolor: 'rgba(255,255,255,0.1)',
                                color: 'white',
                                boxShadow: 'none',
                                '&:before': { display: 'none' }
                            }}
                        >
                            <AccordionSummary 
                                expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}
                                sx={{ minHeight: '40px', '& .MuiAccordionSummary-content': { my: 1 } }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <SortIcon fontSize="small" />
                                    <Typography variant="body2" fontWeight={600}>Sort By</Typography>
                                </Box>
                            </AccordionSummary>
                            <AccordionDetails sx={{ pt: 0 }}>
                                <FormControl fullWidth size="small" sx={{ mb: 1.5 }}>
                                    <Select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value as any)}
                                        sx={{ 
                                            color: 'white',
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                            '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
                                            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' },
                                            '& .MuiSvgIcon-root': { color: 'white' }
                                        }}
                                    >
                                        <MenuItem value="date">Date</MenuItem>
                                        <MenuItem value="priority">Priority</MenuItem>
                                        <MenuItem value="status">Status</MenuItem>
                                    </Select>
                                </FormControl>
                                <FormControl fullWidth size="small">
                                    <Select
                                        value={sortOrder}
                                        onChange={(e) => setSortOrder(e.target.value as any)}
                                        sx={{ 
                                            color: 'white',
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                            '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
                                            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' },
                                            '& .MuiSvgIcon-root': { color: 'white' }
                                        }}
                                    >
                                        <MenuItem value="asc">Ascending</MenuItem>
                                        <MenuItem value="desc">Descending</MenuItem>
                                    </Select>
                                </FormControl>
                            </AccordionDetails>
                        </Accordion>

                        {/* Filter Accordion */}
                        <Accordion 
                            sx={{ 
                                bgcolor: 'rgba(255,255,255,0.1)',
                                color: 'white',
                                boxShadow: 'none',
                                '&:before': { display: 'none' },
                                mt: 1
                            }}
                        >
                            <AccordionSummary 
                                expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}
                                sx={{ minHeight: '40px', '& .MuiAccordionSummary-content': { my: 1 } }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <FilterListIcon fontSize="small" />
                                    <Typography variant="body2" fontWeight={600}>Filter</Typography>
                                </Box>
                            </AccordionSummary>
                            <AccordionDetails sx={{ pt: 0 }}>
                                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1, display: 'block' }}>
                                    Priority
                                </Typography>
                                <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                                    <Select
                                        value={filterPriority}
                                        onChange={(e) => setFilterPriority(e.target.value as any)}
                                        sx={{ 
                                            color: 'white',
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                            '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
                                            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' },
                                            '& .MuiSvgIcon-root': { color: 'white' }
                                        }}
                                    >
                                        <MenuItem value="all">All Priorities</MenuItem>
                                        <MenuItem value={1}>Low</MenuItem>
                                        <MenuItem value={2}>Medium</MenuItem>
                                        <MenuItem value={3}>High</MenuItem>
                                    </Select>
                                </FormControl>
                                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1, display: 'block' }}>
                                    Status
                                </Typography>
                                <FormControl fullWidth size="small">
                                    <Select
                                        value={filterStatus}
                                        onChange={(e) => setFilterStatus(e.target.value as any)}
                                        sx={{ 
                                            color: 'white',
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                            '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
                                            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' },
                                            '& .MuiSvgIcon-root': { color: 'white' }
                                        }}
                                    >
                                        <MenuItem value="all">All Statuses</MenuItem>
                                        <MenuItem value={1}>Open</MenuItem>
                                        <MenuItem value={2}>In Progress</MenuItem>
                                        <MenuItem value={3}>Closed</MenuItem>
                                    </Select>
                                </FormControl>
                            </AccordionDetails>
                        </Accordion>

                        {/* Reset Filters Button */}
                        <Button
                            fullWidth
                            size="small"
                            onClick={() => {
                                setSortBy('date');
                                setSortOrder('desc');
                                setFilterPriority('all');
                                setFilterStatus('all');
                            }}
                            sx={{
                                mt: 2,
                                color: 'white',
                                borderColor: 'rgba(255,255,255,0.3)',
                                '&:hover': {
                                    borderColor: 'rgba(255,255,255,0.5)',
                                    bgcolor: 'rgba(255,255,255,0.1)'
                                }
                            }}
                            variant="outlined"
                        >
                            Reset Filters
                        </Button>
                    </Box>
                </Box>
            </Drawer>

            {/* Main Content */}
            <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
                <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                    My Assigned Tickets
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Manage and resolve tickets assigned to you
                    {(filterPriority !== 'all' || filterStatus !== 'all') && 
                        <Chip 
                            label="Filtered" 
                            size="small" 
                            color="primary" 
                            sx={{ ml: 2 }}
                            onDelete={() => {
                                setFilterPriority('all');
                                setFilterStatus('all');
                            }}
                        />
                    }
                </Typography>
            </Box>

            {/* Stats Cards */}
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ mb: 4 }}>
                <Card sx={{ flex: 1, borderRadius: 2, boxShadow: 2 }}>
                    <CardContent>
                        <Stack direction="row" alignItems="center" spacing={2}>
                            <PendingIcon sx={{ fontSize: 40, color: 'info.main' }} />
                            <Box>
                                <Typography variant="h4" fontWeight="bold">
                                    {pendingTickets}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Pending
                                </Typography>
                            </Box>
                        </Stack>
                    </CardContent>
                </Card>
                <Card sx={{ flex: 1, borderRadius: 2, boxShadow: 2 }}>
                    <CardContent>
                        <Stack direction="row" alignItems="center" spacing={2}>
                            <AssignmentIcon sx={{ fontSize: 40, color: 'warning.main' }} />
                            <Box>
                                <Typography variant="h4" fontWeight="bold">
                                    {inProgressTickets}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    In Progress
                                </Typography>
                            </Box>
                        </Stack>
                    </CardContent>
                </Card>
                <Card sx={{ flex: 1, borderRadius: 2, boxShadow: 2 }}>
                    <CardContent>
                        <Stack direction="row" alignItems="center" spacing={2}>
                            <CompleteIcon sx={{ fontSize: 40, color: 'success.main' }} />
                            <Box>
                                <Typography variant="h4" fontWeight="bold">
                                    {completedTickets}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Completed
                                </Typography>
                            </Box>
                        </Stack>
                    </CardContent>
                </Card>
            </Stack>

            {/* Tickets List */}
            {filteredAndSortedTickets.length === 0 ? (
                <Paper 
                    elevation={2}
                    sx={{ 
                        p: 8, 
                        textAlign: 'center',
                        borderRadius: 3,
                        bgcolor: '#f8fafc',
                        border: '2px dashed #cbd5e1'
                    }}
                >
                    <EmptyIcon sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
                    <Typography variant="h6" fontWeight="bold" color="text.secondary" gutterBottom>
                        No Tickets Found
                    </Typography>
                    <Typography variant="body1" color="text.disabled" sx={{ mb: 3 }}>
                        {(filterPriority !== 'all' || filterStatus !== 'all')
                            ? "No tickets match your current filters. Try adjusting your filter settings."
                            : "You don't have any tickets assigned to you at the moment."}
                    </Typography>
                    {(filterPriority !== 'all' || filterStatus !== 'all') && (
                        <Button 
                            variant="outlined"
                            onClick={() => {
                                setFilterPriority('all');
                                setFilterStatus('all');
                            }}
                            sx={{ fontWeight: 'bold' }}
                        >
                            Clear Filters
                        </Button>
                    )}
                </Paper>
            ) : (
                <Stack spacing={2}>
                    {filteredAndSortedTickets.map((ticket) => {
                    const priority = getPriorityConfig(ticket.priority_id || 0);
                    return (
                        <Card 
                            key={ticket.id}
                            sx={{
                                borderRadius: 2,
                                border: '1px solid #e2e8f0',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    boxShadow: 4,
                                    borderColor: 'primary.main',
                                    transform: 'translateX(4px)'
                                }
                            }}
                        >
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                    <Box sx={{ flex: 1 }}>
                                        <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                                            <Chip 
                                                label={`#${ticket.id}`} 
                                                size="small" 
                                                variant="outlined"
                                                sx={{ fontWeight: 'bold' }}
                                            />
                                            <Chip 
                                                label={priority.label} 
                                                size="small" 
                                                color={priority.color}
                                                sx={{ fontWeight: 'bold' }}
                                            />
                                            <Chip 
                                                label={ticket.status_name || 'N/A'} 
                                                size="small" 
                                                color={getStatusColor(ticket.status_id || 1) as any}
                                                sx={{ fontWeight: 'bold' }}
                                            />
                                        </Stack>
                                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                                            {ticket.subject}
                                        </Typography>
                                        <Typography 
                                            variant="body2" 
                                            color="text.secondary"
                                            sx={{
                                                display: '-webkit-box',
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: 'vertical',
                                                overflow: 'hidden'
                                            }}
                                        >
                                            {ticket.description}
                                        </Typography>
                                    </Box>
                                    <Loadbtn
                                        onClick={() => navigate(`/ticket/${ticket.id}`)}
                                        sx={{ ml: 2 }}
                                    >
                                        View Details
                                    </Loadbtn>
                                </Stack>
                            </CardContent>
                        </Card>
                        );
                    })}
                </Stack>
            )}
                </Container>
            </Box>
        </Box>
    );
}