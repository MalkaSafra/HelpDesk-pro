import { useContext, useState } from "react";
import { 
  Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, 
  ListItemText, Typography, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Button, 
  Dialog, DialogTitle, DialogContent, TextField, Select, MenuItem, 
  InputLabel, FormControl, Chip, IconButton, Divider, DialogActions,
  Card, CardContent, CircularProgress, Alert, Stack, Accordion,
  AccordionSummary, AccordionDetails
} from "@mui/material";
import PeopleIcon from '@mui/icons-material/People';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { GlobalContext } from "../context/AuthContext";
import { getUsers, postUser } from "../context/useUsers";
import { getUserById } from "../services/usersSErvice";
import Tickets from "../pages/tickets";
import { type CreateUserAdmin, type User } from "../types/index";
import { validateName, validateEmail, validatePassword } from "../utils/validations";

const drawerWidth = 260;

export default function AdminView() {
  const context = useContext(GlobalContext);
  const [view, setView] = useState<'users' | 'tickets'>('users');
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openDetailsModal, setOpenDetailsModal] = useState(false);

  // Filtering and Sorting State
  const [sortBy, setSortBy] = useState<'date' | 'priority' | 'status'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterPriority, setFilterPriority] = useState<number | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<number | 'all'>('all');

  const { data: users, isLoading, error, refetch } = getUsers(context?.state.user!);

  const [newUser, setNewUser] = useState<CreateUserAdmin>({
    name: '',
    email: '',
    password: '',
    role: 'customer',
  });

  const [validationErrors, setValidationErrors] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [submitError, setSubmitError] = useState('');

  const handleAddUser = async () => {
    // Clear previous submit error
    setSubmitError('');

    // Validate all fields
    const nameError = validateName(newUser.name);
    const emailError = validateEmail(newUser.email);
    const passwordError = validatePassword(newUser.password);

    setValidationErrors({
      name: nameError,
      email: emailError,
      password: passwordError
    });

    // If any validation fails, don't submit
    if (nameError || emailError || passwordError) {
      return;
    }

    try {
      await postUser(newUser);
      setOpenAddModal(false);
      setNewUser({ name: '', email: '', password: '', role: 'customer' });
      setValidationErrors({ name: '', email: '', password: '' });
      setSubmitError('');
      refetch();
    } catch (err: any) {
      const errorMessage = err?.response?.data?.message || err?.message || 'Failed to create user. Please try again.';
      setSubmitError(errorMessage);
    }
  };

  const handleNameChange = (value: string) => {
    setNewUser({...newUser, name: value});
    // Clear error on change
    if (validationErrors.name) {
      setValidationErrors({...validationErrors, name: ''});
    }
  };

  const handleEmailChange = (value: string) => {
    setNewUser({...newUser, email: value});
    // Clear error on change
    if (validationErrors.email) {
      setValidationErrors({...validationErrors, email: ''});
    }
  };

  const handlePasswordChange = (value: string) => {
    setNewUser({...newUser, password: value});
    // Clear error on change
    if (validationErrors.password) {
      setValidationErrors({...validationErrors, password: ''});
    }
  };

  const [userDetails, setUserDetails] = useState<User | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  const handleViewDetails = async (userId: number) => {
    setOpenDetailsModal(true);
    setIsLoadingDetails(true);
    setUserDetails(null);
    try {
      const user = await getUserById(userId);
      setUserDetails(user);
    } catch (err) {
      // Error handling
    } finally {
      setIsLoadingDetails(false);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'error';
      case 'agent': return 'warning';
      default: return 'success';
    }
  };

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
              Admin Panel
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Management Dashboard
            </Typography>
          </Box>
          <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.12)' }} />
          <List sx={{ px: 1, pt: 2 }}>
            <ListItem disablePadding sx={{ mb: 1 }}>
              <ListItemButton 
                onClick={() => setView('users')} 
                selected={view === 'users'}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.25)' }
                  },
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                }}
              >
                <ListItemIcon sx={{ color: 'white' }}>
                  <PeopleIcon />
                </ListItemIcon>
                <ListItemText 
                  primary="Manage Users" 
                  primaryTypographyProps={{ fontWeight: view === 'users' ? 600 : 400 }}
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton 
                onClick={() => setView('tickets')} 
                selected={view === 'tickets'}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.25)' }
                  },
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                }}
              >
                <ListItemIcon sx={{ color: 'white' }}>
                  <ConfirmationNumberIcon />
                </ListItemIcon>
                <ListItemText 
                  primary="Manage Tickets" 
                  primaryTypographyProps={{ fontWeight: view === 'tickets' ? 600 : 400 }}
                />
              </ListItemButton>
            </ListItem>
          </List>

          {/* Filter and Sort Section - Only show when tickets view is active */}
          {view === 'tickets' && (
            <Box sx={{ px: 1, mt: 2 }}>
              <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.12)', mb: 2 }} />
              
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
          )}
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
        {view === 'users' ? (
          <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1a237e', mb: 0.5 }}>
                  User Management
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Manage and view all system users
                </Typography>
              </Box>
              <Button 
                variant="contained" 
                size="large"
                startIcon={<AddIcon />} 
                onClick={() => setOpenAddModal(true)}
                sx={{ 
                  borderRadius: 2,
                  px: 3,
                  boxShadow: 2,
                  textTransform: 'none',
                  fontWeight: 600
                }}
              >
                Add User
              </Button>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                Failed to load users. Please try again.
              </Alert>
            )}

            <TableContainer 
              component={Paper} 
              elevation={2}
              sx={{ 
                borderRadius: 2,
                overflow: 'hidden'
              }}
            >
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                    <TableCell sx={{ fontWeight: 700, color: '#495057' }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#495057' }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#495057' }}>Email</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#495057' }}>Role</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#495057' }}>Created At</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 700, color: '#495057' }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {isLoading ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                        <CircularProgress />
                        <Typography sx={{ mt: 2 }} color="text.secondary">
                          Loading users...
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ) : users && users.length > 0 ? (
                    users.map((u) => (
                      <TableRow 
                        key={u.id} 
                        hover
                        sx={{ 
                          '&:hover': { backgroundColor: '#f8f9fa' },
                          transition: 'background-color 0.2s'
                        }}
                      >
                        <TableCell sx={{ fontWeight: 500 }}>{u.id}</TableCell>
                        <TableCell sx={{ fontWeight: 500 }}>{u.name}</TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>
                          <Chip 
                            label={u.role.toUpperCase()} 
                            color={getRoleColor(u.role)} 
                            size="small"
                            sx={{ fontWeight: 600 }}
                          />
                        </TableCell>
                        <TableCell>
                          {new Date(u.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </TableCell>
                        <TableCell align="center">
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<VisibilityIcon />}
                            onClick={() => handleViewDetails(u.id)}
                            sx={{ 
                              textTransform: 'none',
                              borderRadius: 1.5,
                              fontWeight: 500
                            }}
                          >
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                        <Typography color="text.secondary">
                          No users found
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        ) : (
          <Tickets 
            sortBy={sortBy}
            sortOrder={sortOrder}
            filterPriority={filterPriority}
            filterStatus={filterStatus}
          />
        )}
      </Box>

      {/* Add User Modal */}
      <Dialog 
        open={openAddModal} 
        onClose={() => {
          setOpenAddModal(false);
          setNewUser({ name: '', email: '', password: '', role: 'customer' });
          setValidationErrors({ name: '', email: '', password: '' });
          setSubmitError('');
        }} 
        fullWidth 
        maxWidth="sm"
        PaperProps={{
          sx: { borderRadius: 2 }
        }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          backgroundColor: '#1976d2',
          color: 'white',
          fontWeight: 600
        }}>
          Add New User
          <IconButton 
            onClick={() => {
              setOpenAddModal(false);
              setNewUser({ name: '', email: '', password: '', role: 'customer' });
              setValidationErrors({ name: '', email: '', password: '' });
              setSubmitError('');
            }} 
            sx={{ color: 'white' }}
            size="small"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          {submitError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {submitError}
            </Alert>
          )}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField 
              label="Full Name" 
              fullWidth 
              variant="outlined"
              value={newUser.name}
              onChange={(e) => handleNameChange(e.target.value)}
              onBlur={() => {
                const error = validateName(newUser.name);
                setValidationErrors({...validationErrors, name: error});
              }}
              placeholder="Enter user's full name"
              error={!!validationErrors.name}
              helperText={validationErrors.name || "Only letters and spaces allowed"}
              required
            />
            <TextField 
              label="Email Address" 
              type="email"
              fullWidth 
              variant="outlined"
              value={newUser.email}
              onChange={(e) => handleEmailChange(e.target.value)}
              onBlur={() => {
                const error = validateEmail(newUser.email);
                setValidationErrors({...validationErrors, email: error});
              }}
              placeholder="user@example.com"
              error={!!validationErrors.email}
              helperText={validationErrors.email || "Enter a valid email address"}
              required
            />
            <TextField 
              label="Password" 
              type="password"
              fullWidth 
              variant="outlined"
              value={newUser.password}
              onChange={(e) => handlePasswordChange(e.target.value)}
              onBlur={() => {
                const error = validatePassword(newUser.password);
                setValidationErrors({...validationErrors, password: error});
              }}
              placeholder="Enter secure password"
              error={!!validationErrors.password}
              helperText={validationErrors.password || "Minimum 6 characters required"}
              required
            />
            <FormControl fullWidth variant="outlined">
              <InputLabel>Role</InputLabel>
              <Select
                value={newUser.role}
                label="Role"
                onChange={(e) => setNewUser({...newUser, role: e.target.value as CreateUserAdmin['role']})}
              >
                <MenuItem value="customer">Customer</MenuItem>
                <MenuItem value="agent">Agent</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2.5, pt: 2 }}>
          <Button 
            onClick={() => {
              setOpenAddModal(false);
              setNewUser({ name: '', email: '', password: '', role: 'customer' });
              setValidationErrors({ name: '', email: '', password: '' });
              setSubmitError('');
            }}
            sx={{ textTransform: 'none', fontWeight: 500 }}
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleAddUser}
            disabled={!newUser.name.trim() || !newUser.email.trim() || !newUser.password}
            sx={{ 
              textTransform: 'none', 
              fontWeight: 600,
              px: 3
            }}
          >
            Create User
          </Button>
        </DialogActions>
      </Dialog>

      {/* User Details Modal */}
      <Dialog 
        open={openDetailsModal} 
        onClose={() => {
          setOpenDetailsModal(false);
          setUserDetails(null);
        }} 
        fullWidth 
        maxWidth="sm"
        PaperProps={{
          sx: { borderRadius: 2 }
        }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          backgroundColor: '#1976d2',
          color: 'white',
          fontWeight: 600
        }}>
          User Details
          <IconButton 
            onClick={() => {
              setOpenDetailsModal(false);
              setUserDetails(null);
            }} 
            sx={{ color: 'white' }}
            size="small"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          {isLoadingDetails ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : userDetails ? (
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600 }}>
                      User ID
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 500 }}>
                      #{userDetails.id}
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Full Name
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500, mt: 0.5 }}>
                      {userDetails.name}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Email Address
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500, mt: 0.5 }}>
                      {userDetails.email}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Role
                    </Typography>
                    <Box sx={{ mt: 0.5 }}>
                      <Chip 
                        label={userDetails.role?.toUpperCase() || 'N/A'} 
                        color={getRoleColor(userDetails.role)} 
                        sx={{ fontWeight: 600 }}
                      />
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Account Created
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500, mt: 0.5 }}>
                      {new Date(userDetails.created_at).toLocaleString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ) : (
            <Alert severity="error">Failed to load user details</Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2.5, pt: 2 }}>
          <Button 
            onClick={() => {
              setOpenDetailsModal(false);
              setUserDetails(null);
            }}
            variant="contained"
            sx={{ textTransform: 'none', fontWeight: 500 }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}