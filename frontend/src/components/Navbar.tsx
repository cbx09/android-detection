
import React from 'react';
import { AppBar, Toolbar, Button, IconButton, Typography, useTheme, Box, alpha } from '@mui/material';
import { Home, History, Settings, Info, Brightness4, Brightness7 } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <AppBar 
      position="sticky" 
      sx={{ 
        zIndex: 1300, 
        width: '100%', 
        bgcolor: theme.palette.mode === 'dark' 
          ? alpha(theme.palette.background.paper, 0.95) 
          : alpha(theme.palette.background.paper, 0.98),
        backdropFilter: 'blur(10px)',
        boxShadow: theme.palette.mode === 'dark'
          ? '0 4px 20px rgba(0, 0, 0, 0.5)'
          : '0 4px 20px rgba(0, 0, 0, 0.08)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.3s ease',
        borderRadius: '0px',
      }}
    >
      <Toolbar 
        sx={{ 
          justifyContent: 'space-between', 
          px: { xs: 1.5, sm: 2, md: 3, lg: 4 }, 
          py: { xs: 1, sm: 1.25, md: 1.5 },
          minHeight: { xs: 56, sm: 64, md: 70 },
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 0.75, sm: 1 },
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)',
            },
          }}
          onClick={() => navigate('/home')}
        >
          <Box
            sx={{
              width: { xs: 32, sm: 36, md: 40 },
              height: { xs: 32, sm: 36, md: 40 },
              borderRadius: '50%',
              bgcolor: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.4)}`,
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.6)}`,
                transform: 'rotate(10deg)',
              },
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: 'white',
                fontWeight: 800,
                fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' },
              }}
            >
              🛡️
            </Typography>
          </Box>
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 800,
              letterSpacing: '1px',
              fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' },
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: { xs: 'none', sm: 'block' },
            }}
          >
            AMD
          </Typography>
        </Box>

        {/* Navigation Buttons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.25, sm: 0.5, md: 1 } }}>
          {[
            { label: 'Home', icon: <Home />, path: '/home' },
            { label: 'History', icon: <History />, path: '/history' },
            { label: 'Settings', icon: <Settings />, path: '/settings' },
            { label: 'About', icon: <Info />, path: '/about' },
          ].map((item) => (
            <Button
              key={item.label}
              color="inherit"
              startIcon={item.icon}
              onClick={() => navigate(item.path)}
              sx={{
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: 0,
                px: { xs: 0.75, sm: 1.25, md: 2 },
                py: { xs: 0.75, sm: 0.85, md: 1 },
                minWidth: { xs: 'auto', sm: 'auto', md: 'auto' },
                fontSize: { xs: '0.8rem', sm: '0.875rem', md: '1rem' },
                color: 'text.primary',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '& .MuiButton-startIcon': {
                  marginRight: { xs: 0, sm: '4px', md: '8px' },
                  marginLeft: 0,
                  transition: 'transform 0.3s ease',
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  width: 0,
                  height: '2px',
                  bgcolor: 'primary.main',
                  transform: 'translateX(-50%)',
                  transition: 'width 0.3s ease',
                },
                '&:hover': {
                  color: 'primary.main',
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                  transform: 'translateY(-2px)',
                  '&::before': {
                    width: '80%',
                  },
                },
                '&:hover .MuiButton-startIcon': {
                  transform: 'scale(1.2) rotate(5deg)',
                },
              }}
            >
              <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                {item.label}
              </Box>
            </Button>
          ))}

          {/* Theme Toggle Button */}
          <IconButton
            onClick={() => setDarkMode(!darkMode)}
            sx={{
              ml: { xs: 0.5, sm: 0.75, md: 1 },
              width: { xs: 36, sm: 40, md: 44 },
              height: { xs: 36, sm: 40, md: 44 },
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
              border: '2px solid',
              borderColor: 'transparent',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.2),
                borderColor: 'primary.main',
                transform: 'scale(1.1) rotate(180deg)',
                boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
              },
              '& .MuiSvgIcon-root': {
                fontSize: { xs: '1.2rem', sm: '1.3rem', md: '1.5rem' },
                transition: 'all 0.4s ease',
              },
            }}
          >
            {darkMode ? (
              <Brightness7 sx={{ color: 'primary.main' }} />
            ) : (
              <Brightness4 sx={{ color: 'primary.main' }} />
            )}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
