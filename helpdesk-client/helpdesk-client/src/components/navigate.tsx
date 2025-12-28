import { Link, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Button, Box, Container, Typography, alpha } from '@mui/material';
import { 
  SupportAgent as LogoIcon,
  Logout as LogoutIcon
} from '@mui/icons-material';
import { useAuth } from '../context/useAuth';
import { useNavigate } from 'react-router-dom';
import { GlobalContext } from '../context/AuthContext';
import { useContext } from 'react';

export default function MyNavigate() {
  const location = useLocation();
  const { logoutUse } = useAuth();
  const navigate = useNavigate();
  const context = useContext(GlobalContext);
  const isConnected = context?.state?.token != null;

  const handleLogout = () => {
    logoutUse();
    navigate('/');
  };


  const navLinks = [
    { label: 'Home', path: '/', show: true }, 
    { label: 'Login', path: '/login', show: !isConnected }, 
    { label: 'Registration', path: '/registration', show: !isConnected },
    { label: 'Dashboard', path: '/dashboard', show: isConnected },
  ];

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        backgroundColor: alpha('#ffffff', 0.95),
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${alpha('#000000', 0.08)}`,
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.05)',
        color: '#1a1a1a',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', minHeight: '70px !important', px: 0 }}>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box 
              sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                p: 1.2, 
                borderRadius: '14px', 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 16px rgba(102, 126, 234, 0.4)',
                transform: 'rotate(-5deg)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'rotate(0deg) scale(1.05)',
                  boxShadow: '0 12px 24px rgba(102, 126, 234, 0.5)'
                }
              }}
            >
              <LogoIcon sx={{ color: 'white', fontSize: '1.8rem' }} />
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <Typography 
                variant="h5" 
                sx={{ 
                  fontWeight: 800, 
                  fontSize: '1.4rem', 
                  letterSpacing: -0.8,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                HelpDesk Pro
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  fontSize: '0.65rem', 
                  color: 'text.secondary',
                  fontWeight: 600,
                  letterSpacing: 1.5,
                  textTransform: 'uppercase',
                  mt: -0.3
                }}
              >
                Support System
              </Typography>
            </Box>
          </Box>

          <Box component="nav" sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            {navLinks.filter(link => link.show).map((link) => {
              const active = location.pathname === link.path;
              return (
                <Button
                  key={link.path}
                  component={Link}
                  to={link.path}
                  sx={{
                    px: 2.5,
                    py: 1,
                    borderRadius: '12px',
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    fontWeight: active ? 700 : 500,
                    color: active ? 'primary.main' : 'text.secondary',
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    '&::after': active ? {
                      content: '""',
                      position: 'absolute',
                      bottom: 6,
                      left: '25%',
                      width: '50%',
                      height: '3px',
                      backgroundColor: 'primary.main',
                      borderRadius: '10px'
                    } : {},
                    '&:hover': {
                      backgroundColor: alpha('#1976d2', 0.05),
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  {link.label}
                </Button>
              );
            })}

            {isConnected && (
              <Button
                onClick={handleLogout}
                variant="contained"
                startIcon={<LogoutIcon />}
                sx={{
                  px: 2.5,
                  py: 1,
                  borderRadius: '12px',
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  backgroundColor: '#d32f2f',
                  marginLeft: 2,
                  '&:hover': {
                    backgroundColor: '#b71c1c',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Logout
              </Button>
            )}
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
}