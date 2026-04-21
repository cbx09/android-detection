import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Stack,
  Switch,
  Button,
  Card,
  CardContent,
  Divider,
  Chip,
  Fade,
  Grow,
  Zoom,
  alpha,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import NotificationsIcon from '@mui/icons-material/Notifications';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import InfoIcon from '@mui/icons-material/Info';

export default function SettingsPage() {
  console.log("SettingsPage loaded");

  const navigate = useNavigate();
  const [autoScan, setAutoScan] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 3, sm: 4, md: 2 },
        px: { xs: 1.5, sm: 2, md: 3 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="md">
        {/* Hero Section */}
        <Fade in timeout={800}>
          <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                color: 'primary.main',
                fontWeight: 800,
                letterSpacing: '-1px',
                fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem', lg: '3rem' },
                mb: 2,
                animation: 'fadeInDown 0.8s ease-out',
                '@keyframes fadeInDown': {
                  '0%': {
                    opacity: 0,
                    transform: 'translateY(-20px)',
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                },
              }}
            >
              ⚙️ Settings
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                fontWeight: 400,
                mb: 3,
                fontSize: { xs: '0.95rem', sm: '1rem', md: '1.25rem' },
                animation: 'fadeInUp 0.8s ease-out 0.2s backwards',
                '@keyframes fadeInUp': {
                  '0%': {
                    opacity: 0,
                    transform: 'translateY(20px)',
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                },
              }}
            >
              Customize your malware detection experience
            </Typography>
          </Box>
        </Fade>

        {/* Scan Preferences Card */}
        <Grow in timeout={1000} style={{ transitionDelay: '200ms' }}>
          <Card
            elevation={0}
            sx={{
              mb: 3,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                transform: 'translateY(-4px)',
              },
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 1 }} alignItems={{ xs: 'center', sm: 'center' }} sx={{ mb: 3, textAlign: { xs: 'center', sm: 'left' } }}>
                <FlashOnIcon 
                  color="primary" 
                  sx={{
                    fontSize: { xs: 24, sm: 28, md: 32 },
                    animation: 'pulse 2s ease-in-out infinite',
                    '@keyframes pulse': {
                      '0%, 100%': { transform: 'scale(1)' },
                      '50%': { transform: 'scale(1.1)' },
                    },
                  }}
                />
                <Typography
                  variant="h5"
                  sx={{
                    color: 'text.primary',
                    fontWeight: 700,
                    fontSize: { xs: '1.125rem', sm: '1.25rem', md: '1.5rem' },
                  }}
                >
                  Scan Preferences
                </Typography>
              </Stack>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  justifyContent: { xs: 'flex-start', sm: 'space-between' },
                  alignItems: { xs: 'flex-start', sm: 'center' },
                  gap: { xs: 2, sm: 0 },
                  p: { xs: 1.5, sm: 2 },
                  borderRadius: 2,
                  bgcolor: 'background.default',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: '100%',
                    width: '4px',
                    bgcolor: 'primary.main',
                    transform: 'scaleY(0)',
                    transformOrigin: 'top',
                    transition: 'transform 0.3s ease',
                  },
                  '&:hover': {
                    bgcolor: 'action.hover',
                    transform: 'translateX(8px)',
                    '&::before': {
                      transform: 'scaleY(1)',
                    },
                  },
                }}
              >
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body1" fontWeight={600} sx={{ fontSize: { xs: '0.95rem', md: '1rem' } }}>
                    Auto-scan on upload
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                    Automatically analyze APK files after upload
                  </Typography>
                </Box>
                <Switch
                  checked={autoScan}
                  onChange={() => setAutoScan(!autoScan)}
                  color="primary"
                  sx={{
                    '& .MuiSwitch-thumb': {
                      transition: 'all 0.3s ease',
                    },
                    '&:hover .MuiSwitch-thumb': {
                      boxShadow: '0 0 12px rgba(25, 118, 210, 0.5)',
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grow>

        {/* Notifications Card */}
        <Grow in timeout={1000} style={{ transitionDelay: '400ms' }}>
          <Card
            elevation={0}
            sx={{
              mb: 3,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                transform: 'translateY(-4px)',
              },
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 1 }} alignItems={{ xs: 'center', sm: 'center' }} sx={{ mb: 3, textAlign: { xs: 'center', sm: 'left' } }}>
                <NotificationsIcon 
                  color="primary"
                  sx={{
                    fontSize: { xs: 24, sm: 28, md: 32 },
                    animation: 'ring 2s ease-in-out infinite',
                    transformOrigin: 'top center',
                    '@keyframes ring': {
                      '0%, 100%': { transform: 'rotate(0deg)' },
                      '10%, 30%': { transform: 'rotate(-10deg)' },
                      '20%, 40%': { transform: 'rotate(10deg)' },
                    },
                  }}
                />
                <Typography
                  variant="h5"
                  sx={{
                    color: 'text.primary',
                    fontWeight: 700,
                    fontSize: { xs: '1.125rem', sm: '1.25rem', md: '1.5rem' },
                  }}
                >
                  Notifications
                </Typography>
              </Stack>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  justifyContent: { xs: 'flex-start', sm: 'space-between' },
                  alignItems: { xs: 'flex-start', sm: 'center' },
                  gap: { xs: 2, sm: 0 },
                  p: { xs: 1.5, sm: 2 },
                  borderRadius: 2,
                  bgcolor: 'background.default',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: '100%',
                    width: '4px',
                    bgcolor: 'primary.main',
                    transform: 'scaleY(0)',
                    transformOrigin: 'top',
                    transition: 'transform 0.3s ease',
                  },
                  '&:hover': {
                    bgcolor: 'action.hover',
                    transform: 'translateX(8px)',
                    '&::before': {
                      transform: 'scaleY(1)',
                    },
                  },
                }}
              >
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body1" fontWeight={600} sx={{ fontSize: { xs: '0.95rem', md: '1rem' } }}>
                    Scan result alerts
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                    Get notified when scan completes
                  </Typography>
                </Box>
                <Switch
                  checked={notifications}
                  onChange={() => setNotifications(!notifications)}
                  color="primary"
                  sx={{
                    '& .MuiSwitch-thumb': {
                      transition: 'all 0.3s ease',
                    },
                    '&:hover .MuiSwitch-thumb': {
                      boxShadow: '0 0 12px rgba(25, 118, 210, 0.5)',
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grow>

        {/* System Information Card */}
        <Grow in timeout={1000} style={{ transitionDelay: '600ms' }}>
          <Card
            elevation={0}
            sx={{
              mb: 4,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                transform: 'translateY(-4px)',
              },
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 1 }} alignItems={{ xs: 'center', sm: 'center' }} sx={{ mb: 3, textAlign: { xs: 'center', sm: 'left' } }}>
                <InfoIcon 
                  color="primary"
                  sx={{
                    fontSize: { xs: 24, sm: 28, md: 32 },
                    animation: 'spin 3s linear infinite',
                    '@keyframes spin': {
                      '0%': { transform: 'rotate(0deg)' },
                      '100%': { transform: 'rotate(360deg)' },
                    },
                  }}
                />
                <Typography
                  variant="h5"
                  sx={{
                    color: 'text.primary',
                    fontWeight: 700,
                    fontSize: { xs: '1.125rem', sm: '1.25rem', md: '1.5rem' },
                  }}
                >
                  System Information
                </Typography>
              </Stack>
              <Stack spacing={{ xs: 1.5, md: 2 }}>
                <Zoom in timeout={1000} style={{ transitionDelay: '800ms' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      justifyContent: { xs: 'space-between', sm: 'space-between' },
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      gap: { xs: 1, sm: 0 },
                      p: { xs: 1.5, sm: 2 },
                      borderRadius: 2,
                      bgcolor: 'background.default',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        bgcolor: 'action.hover',
                        transform: 'scale(1.02)',
                      },
                    }}
                  >
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.85rem', md: '0.875rem' } }}>
                      App Version
                    </Typography>
                    <Chip 
                      label="1.0.0" 
                      size="small" 
                      color="primary" 
                      variant="outlined"
                      sx={{
                        fontSize: { xs: '0.7rem', md: '0.75rem' },
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'scale(1.1)',
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                        },
                      }}
                    />
                  </Box>
                </Zoom>
                <Divider />
                <Zoom in timeout={1000} style={{ transitionDelay: '900ms' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      justifyContent: { xs: 'space-between', sm: 'space-between' },
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      gap: { xs: 1, sm: 0 },
                      p: { xs: 1.5, sm: 2 },
                      borderRadius: 2,
                      bgcolor: 'background.default',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        bgcolor: 'action.hover',
                        transform: 'scale(1.02)',
                      },
                    }}
                  >
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.85rem', md: '0.875rem' } }}>
                      Last Update
                    </Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.85rem', md: '0.875rem' } }}>
                      march 25, 2026
                    </Typography>
                  </Box>
                </Zoom>
                <Divider />
                <Zoom in timeout={1000} style={{ transitionDelay: '1000ms' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      justifyContent: { xs: 'space-between', sm: 'space-between' },
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      gap: { xs: 1, sm: 0 },
                      p: { xs: 1.5, sm: 2 },
                      borderRadius: 2,
                      bgcolor: 'background.default',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        bgcolor: 'action.hover',
                        transform: 'scale(1.02)',
                      },
                    }}
                  >
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.85rem', md: '0.875rem' } }}>
                      Backend Status
                    </Typography>
                    <Chip 
                      label="Connected" 
                      size="small" 
                      color="success"
                      sx={{
                        fontSize: { xs: '0.7rem', md: '0.75rem' },
                        transition: 'all 0.3s ease',
                        animation: 'pulse 2s ease-in-out infinite',
                        '@keyframes pulse': {
                          '0%, 100%': { opacity: 1 },
                          '50%': { opacity: 0.7 },
                        },
                        '&:hover': {
                          transform: 'scale(1.1)',
                          boxShadow: '0 4px 12px rgba(46, 125, 50, 0.3)',
                        },
                      }}
                    />
                  </Box>
                </Zoom>
              </Stack>
            </CardContent>
          </Card>
        </Grow>

        {/* Action Button */}
        <Fade in timeout={1200}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Button
              variant="outlined"
              size="large"
              startIcon={<HomeIcon />}
              onClick={() => navigate('/home')}
              sx={{
                px: { xs: 3, md: 4 },
                py: { xs: 1.25, md: 1.5 },
                borderWidth: 2,
                fontWeight: 600,
                position: 'relative',
                overflow: 'hidden',
                width: { xs: '100%', sm: 'auto' },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 0,
                  height: 0,
                  borderRadius: '50%',
                  background: (theme) => alpha(theme.palette.primary.main, 0.1),
                  transform: 'translate(-50%, -50%)',
                  transition: 'width 0.6s, height 0.6s',
                },
                '&:hover': {
                  borderWidth: 2,
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
                  '&::before': {
                    width: '300px',
                    height: '300px',
                  },
                },
                transition: 'all 0.3s ease',
              }}
            >
              Back to Home
            </Button>
          </Box>
        </Fade>

        {/* Footer */}
        <Fade in timeout={1400}>
          <Box
            sx={{
              textAlign: 'center',
              py: { xs: 2, md: 3 },
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
              Welcome to the <strong>Android Malware Detection</strong> platform, developed as a final-year project. This system analyzes APK files using AI-based techniques to detect potential threats and ensure application security.
            </Typography>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
}