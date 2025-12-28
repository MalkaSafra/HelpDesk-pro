import { 
  Box, 
  Container, 
  Typography, 
  Stack, 
  Card, 
  CardActionArea, 
  alpha,
  Chip,
  Paper,
  Avatar
} from '@mui/material';
import { 
  ConfirmationNumberOutlined as TicketIcon, 
  Speed as DashboardIcon, 
  LockOutlined as LoginIcon, 
  PersonAdd as RegisterIcon,
  People as UsersIcon,
  Assignment as AssignedIcon,
  AccountCircle as ProfileIcon,
  Inventory as InventoryIcon,
  AdminPanelSettings as AdminIcon,
  SupportAgent as AgentIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { GlobalContext } from '../context/AuthContext';

export default function HomePage() {
  const navigate = useNavigate();
  const context = useContext(GlobalContext);
  const isLoggedIn = context?.state?.token != null;
  const user = context?.state?.user;

  // Actions for non-logged users
  const guestActions = [
    { 
      title: 'Login', 
      subtitle: 'Access your account and saved data', 
      icon: <LoginIcon fontSize="large" />, 
      path: '/login',
      color: '#007FFF' 
    },
    { 
      title: 'Register', 
      subtitle: 'Create a new account to get started', 
      icon: <RegisterIcon fontSize="large" />, 
      path: '/registration',
      color: '#00D1B2' 
    }
  ];

  // Actions for Customer role
  const customerActions = [
    { 
      title: 'My Dashboard', 
      subtitle: 'View your tickets and activity', 
      icon: <DashboardIcon fontSize="large" />, 
      path: '/dashboard',
      color: '#007FFF' 
    },
    { 
      title: 'Create Ticket', 
      subtitle: 'Need help? Open a new support request', 
      icon: <TicketIcon fontSize="large" />, 
      path: '/new-ticket',
      color: '#00D1B2' 
    }
  ];

  // Actions for Agent role
  const agentActions = [
    { 
      title: 'My Dashboard', 
      subtitle: 'Manage assigned tickets', 
      icon: <DashboardIcon fontSize="large" />, 
      path: '/dashboard',
      color: '#FF6B35' 
    },
    { 
      title: 'View All Tickets', 
      subtitle: 'Browse and respond to support requests', 
      icon: <AssignedIcon fontSize="large" />, 
      path: '/dashboard',
      color: '#7C4DFF' 
    }
  ];

  // Actions for Admin role
  const adminActions = [
    { 
      title: 'Admin Dashboard', 
      subtitle: 'Manage system and users', 
      icon: <DashboardIcon fontSize="large" />, 
      path: '/dashboard',
      color: '#D32F2F' 
    },
    { 
      title: 'Manage Users', 
      subtitle: 'View and create system users', 
      icon: <UsersIcon fontSize="large" />, 
      path: '/dashboard',
      color: '#F57C00' 
    },
    { 
      title: 'All Tickets', 
      subtitle: 'Overview of all support tickets', 
      icon: <InventoryIcon fontSize="large" />, 
      path: '/dashboard',
      color: '#7C4DFF' 
    }
  ];

  // Select actions based on user role
  const getMenuActions = () => {
    if (!isLoggedIn) return guestActions;
    if (user?.role === 'admin') return adminActions;
    if (user?.role === 'agent') return agentActions;
    return customerActions;
  };

  const menuActions = getMenuActions();

  // Get role badge
  const getRoleBadge = () => {
    if (!user?.role) return null;
    
    const roleConfig = {
      admin: { label: 'Administrator', color: '#D32F2F', icon: <AdminIcon /> },
      agent: { label: 'Support Agent', color: '#F57C00', icon: <AgentIcon /> },
      customer: { label: 'Customer', color: '#007FFF', icon: <ProfileIcon /> }
    };

    const config = roleConfig[user.role as keyof typeof roleConfig];
    
    return (
      <Chip 
        icon={config.icon}
        label={config.label} 
        sx={{ 
          bgcolor: alpha(config.color, 0.1),
          color: config.color,
          fontWeight: 700,
          fontSize: '0.9rem',
          py: 2,
          px: 1
        }}
      />
    );
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center',
      background: isLoggedIn 
        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
        : 'radial-gradient(circle at top right, #f0f7ff 0%, #ffffff 100%)' ,
      py: 6
    }}>
      <Container maxWidth="md">
        
        {/* Hero Section */}
        <Stack spacing={2} alignItems="center" textAlign="center" sx={{ mb: 6 }}>
          {isLoggedIn && (
            <Paper 
              elevation={3}
              sx={{ 
                p: 3, 
                borderRadius: 3,
                bgcolor: 'rgba(255,255,255,0.95)',
                mb: 2,
                width: '100%'
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2} justifyContent="center">
                <Avatar 
                  sx={{ 
                    width: 60, 
                    height: 60, 
                    bgcolor: 'primary.main',
                    fontSize: '1.5rem',
                    fontWeight: 'bold'
                  }}
                >
                  {user?.name?.charAt(0).toUpperCase()}
                </Avatar>
                <Box textAlign="left">
                  <Typography variant="h5" fontWeight="bold" color="text.primary">
                    Welcome back, {user?.name}!
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    {getRoleBadge()}
                  </Box>
                </Box>
              </Stack>
            </Paper>
          )}

          {!isLoggedIn && (
            <>
              <Typography 
                variant="overline" 
                sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: 2 }}
              >
                HELPDESK SYSTEM
              </Typography>
              <Typography 
                variant="h2" 
                sx={{ fontWeight: 800, color: '#1A2027', lineHeight: 1.1 }}
              >
                Streamline Your <br />
                <span style={{ color: '#007FFF' }}>Helpdesk Experience</span>
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 500, fontSize: '1.1rem' }}>
                A fast, intuitive, and powerful way to manage your support tickets and stay productive.
              </Typography>
            </>
          )}

          {isLoggedIn && (
            <Typography 
              variant="h6" 
              sx={{ 
                color: 'white', 
                fontWeight: 500,
                textShadow: '0 2px 4px rgba(0,0,0,0.2)' 
              }}
            >
              What would you like to do today?
            </Typography>
          )}
        </Stack>

        {/* Action Cards Container */}
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          spacing={3} 
          justifyContent="center"
        >
          {menuActions.map((action, index) => (
            <Card 
              key={index}
              elevation={isLoggedIn ? 4 : 0}
              sx={{ 
                flex: 1,
                borderRadius: 4, 
                border: isLoggedIn ? 'none' : '1px solid',
                borderColor: alpha('#E0E3E7', 0.6),
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                bgcolor: isLoggedIn ? 'rgba(255,255,255,0.95)' : 'white',
                '&:hover': { 
                  transform: 'translateY(-8px)',
                  boxShadow: `0 12px 24px ${alpha(action.color, 0.25)}`,
                  borderColor: action.color
                } 
              }}
            >
              <CardActionArea 
                onClick={() => navigate(action.path)} 
                sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
              >
                <Box sx={{ 
                  p: 1.5, 
                  borderRadius: 3, 
                  display: 'flex', 
                  bgcolor: alpha(action.color, 0.1), 
                  color: action.color,
                  mb: 3
                }}>
                  {action.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  {action.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {action.subtitle}
                </Typography>
              </CardActionArea>
            </Card>
          ))}
        </Stack>

        {/* Bottom Footer CTA */}
        {!isLoggedIn && (
          <Box sx={{ mt: 8, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Need help? Contact our support team for assistance.
            </Typography>
          </Box>
        )}

      </Container>
    </Box>
  );
}