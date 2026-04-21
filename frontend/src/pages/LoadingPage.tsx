import { useEffect, useState } from 'react';
import {
  Container,
  Box,
  Typography,
  LinearProgress,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Fade,
  Grow,
  alpha,
} from '@mui/material';
import { Check, Autorenew, HourglassEmpty, Cancel } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const processSteps = [
  { label: 'File validation complete', status: 'completed', icon: <Check color="success" /> },
  { label: 'Extracting static features...', status: 'active', icon: <Autorenew color="info" /> },
  { label: 'ML model classification', status: 'pending', icon: <HourglassEmpty color="action" /> },
];

export default function LoadingPage() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Progress bar animation
    const progressTimer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(progressTimer);
          return 100;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 500);

    // Step progression
    const stepTimer1 = setTimeout(() => setCurrentStep(1), 2000);
    const stepTimer2 = setTimeout(() => setCurrentStep(2), 4000);

    // Navigate to results
    const navigateTimer = setTimeout(() => navigate('/results'), 6000);

    return () => {
      clearInterval(progressTimer);
      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      clearTimeout(navigateTimer);
    };
  }, [navigate]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 3, sm: 4, md: 5, lg: 6 },
        px: { xs: 2, sm: 3, md: 4 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        {/* Header */}
        <Fade in timeout={800}>
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{
              color: 'info.main',
              fontWeight: 800,
              mb: { xs: 3, sm: 3.5, md: 4 },
              fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' },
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
            🔍 Analyzing APK File
          </Typography>
        </Fade>

        {/* Animated Icon */}
        <Grow in timeout={1000}>
          <Box
            sx={{
              width: { xs: 100, sm: 120, md: 140, lg: 160 },
              height: { xs: 100, sm: 120, md: 140, lg: 160 },
              mx: 'auto',
              mb: { xs: 3, sm: 3.5, md: 4 },
              borderRadius: '50%',
              bgcolor: (theme) => alpha(theme.palette.info.main, 0.1),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 8px 32px ${alpha('#2563eb', 0.2)}`,
              animation: 'pulse 2s ease-in-out infinite',
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: { xs: -8, md: -10 },
                left: { xs: -8, md: -10 },
                right: { xs: -8, md: -10 },
                bottom: { xs: -8, md: -10 },
                borderRadius: '50%',
                border: '2px solid',
                borderColor: 'info.main',
                opacity: 0.3,
                animation: 'ripple 2s ease-out infinite',
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                top: { xs: -16, md: -20 },
                left: { xs: -16, md: -20 },
                right: { xs: -16, md: -20 },
                bottom: { xs: -16, md: -20 },
                borderRadius: '50%',
                border: '2px solid',
                borderColor: 'info.main',
                opacity: 0.2,
                animation: 'ripple 2s ease-out 0.5s infinite',
              },
              '@keyframes pulse': {
                '0%, 100%': { transform: 'scale(1)' },
                '50%': { transform: 'scale(1.05)' },
              },
              '@keyframes ripple': {
                '0%': {
                  transform: 'scale(1)',
                  opacity: 0.3,
                },
                '100%': {
                  transform: 'scale(1.3)',
                  opacity: 0,
                },
              },
            }}
          >
            <Autorenew
              sx={{
                fontSize: { xs: 50, sm: 60, md: 70, lg: 80 },
                color: 'info.main',
                animation: 'spin 1.5s linear infinite',
                '@keyframes spin': {
                  from: { transform: 'rotate(0deg)' },
                  to: { transform: 'rotate(360deg)' },
                },
              }}
            />
          </Box>
        </Grow>

        {/* Progress Bar */}
        <Fade in timeout={1200}>
          <Box sx={{ maxWidth: 500, mx: 'auto', mb: { xs: 2.5, sm: 3 } }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mb: 1,
                alignItems: 'center',
              }}
            >
              <Typography 
                variant="body1" 
                color="text.primary" 
                fontWeight={600}
                sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}
              >
                Processing...
              </Typography>
              <Typography
                variant="h6"
                color="info.main"
                fontWeight={700}
                sx={{
                  fontSize: { xs: '1.1rem', sm: '1.25rem' },
                  animation: 'countUp 0.3s ease-out',
                  '@keyframes countUp': {
                    '0%': { transform: 'scale(0.8)', opacity: 0.5 },
                    '100%': { transform: 'scale(1)', opacity: 1 },
                  },
                }}
              >
                {Math.round(progress)}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: { xs: 10, sm: 12 },
                borderRadius: 6,
                bgcolor: 'grey.200',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 6,
                  background: 'linear-gradient(90deg, #2563eb 0%, #3b82f6 100%)',
                  transition: 'transform 0.4s ease',
                },
              }}
            />
          </Box>
        </Fade>

        {/* Status Text */}
        <Fade in timeout={1400}>
          <Box sx={{ mb: { xs: 3, sm: 3.5, md: 4 } }}>
            <Typography
              variant="body1"
              color="text.primary"
              sx={{ 
                mb: 1, 
                fontWeight: 600,
                fontSize: { xs: '0.95rem', sm: '1rem' }
              }}
            >
              {processSteps[currentStep]?.label}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                fontSize: { xs: '0.85rem', sm: '0.875rem' },
                animation: 'blink 1.5s ease-in-out infinite',
                '@keyframes blink': {
                  '0%, 100%': { opacity: 1 },
                  '50%': { opacity: 0.5 },
                },
              }}
            >
              Estimated time: {currentStep === 0 ? '20' : currentStep === 1 ? '10' : '5'} seconds
            </Typography>
          </Box>
        </Fade>

        {/* Process Steps */}
        <Grow in timeout={1600}>
          <Box
            sx={{
              bgcolor: 'background.paper',
              borderRadius: { xs: 2, sm: 2.5, md: 3 },
              p: { xs: 2, sm: 2.5, md: 3 },
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              border: '1px solid',
              borderColor: 'divider',
              mb: { xs: 3, sm: 3.5, md: 4 },
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            <Typography
              variant="h5"
              component="h2"
              gutterBottom
              sx={{
                color: 'text.primary',
                mb: { xs: 2, sm: 2.5, md: 3 },
                fontWeight: 700,
                fontSize: { xs: '1.15rem', sm: '1.35rem', md: '1.5rem' },
              }}
            >
              Processing Steps
            </Typography>
            <List sx={{ width: '100%' }}>
              {processSteps.map((step, index) => {
                const isCompleted = index < currentStep;
                const isActive = index === currentStep;

                return (
                  <Fade
                    in
                    timeout={1000}
                    style={{ transitionDelay: `${800 + index * 200}ms` }}
                    key={index}
                  >
                    <ListItem
                      sx={{
                        py: { xs: 1.75, sm: 2 },
                        px: { xs: 1, sm: 1.5, md: 2 },
                        borderBottom:
                          index < processSteps.length - 1 ? '1px solid' : 'none',
                        borderColor: 'divider',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        position: 'relative',
                        bgcolor: isActive
                          ? (theme) => alpha(theme.palette.info.main, 0.05)
                          : 'transparent',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          height: '100%',
                          width: { xs: '3px', sm: '4px' },
                          bgcolor: isCompleted
                            ? 'success.main'
                            : isActive
                            ? 'info.main'
                            : 'transparent',
                          transform: isCompleted || isActive ? 'scaleY(1)' : 'scaleY(0)',
                          transformOrigin: 'top',
                          transition: 'transform 0.3s ease',
                        },
                        '&:hover': {
                          bgcolor: (theme) =>
                            isActive
                              ? alpha(theme.palette.info.main, 0.1)
                              : alpha(theme.palette.primary.main, 0.03),
                          transform: { xs: 'translateX(4px)', sm: 'translateX(6px)', md: 'translateX(8px)' },
                        },
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: { xs: 36, sm: 44, md: 56 },
                          '& .MuiSvgIcon-root': {
                            fontSize: { xs: 22, sm: 26, md: 28 },
                            animation:
                              isActive && index === 1
                                ? 'spin 1.5s linear infinite'
                                : 'none',
                            transition: 'all 0.3s ease',
                          },
                        }}
                      >
                        {isCompleted ? (
                          <Check
                            color="success"
                            sx={{
                              animation: 'checkmark 0.5s ease-out',
                              '@keyframes checkmark': {
                                '0%': { transform: 'scale(0) rotate(-45deg)' },
                                '50%': { transform: 'scale(1.2) rotate(5deg)' },
                                '100%': { transform: 'scale(1) rotate(0deg)' },
                              },
                            }}
                          />
                        ) : isActive ? (
                          <Autorenew color="info" />
                        ) : (
                          <HourglassEmpty color="action" />
                        )}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: isActive ? 600 : 400,
                              fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' },
                              color: isCompleted
                                ? 'success.main'
                                : isActive
                                ? 'info.main'
                                : 'text.secondary',
                              transition: 'all 0.3s ease',
                            }}
                          >
                            {step.label}
                          </Typography>
                        }
                      />
                    </ListItem>
                  </Fade>
                );
              })}
            </List>
          </Box>
        </Grow>

        {/* Cancel Button */}
        <Fade in timeout={1800}>
          <Button
            variant="outlined"
            color="error"
            size="large"
            startIcon={<Cancel />}
            onClick={() => navigate('/home')}
            sx={{
              borderRadius: { xs: 2, sm: 2.5, md: 3 },
              px: { xs: 3, sm: 3.5, md: 4 },
              py: { xs: 1.25, sm: 1.35, md: 1.5 },
              borderWidth: 2,
              fontWeight: 600,
              fontSize: { xs: '0.9rem', sm: '0.95rem', md: '1rem' },
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: 0,
                height: 0,
                borderRadius: '50%',
                background: (theme) => alpha(theme.palette.error.main, 0.1),
                transform: 'translate(-50%, -50%)',
                transition: 'width 0.6s, height 0.6s',
              },
              '&:hover': {
                borderWidth: 2,
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 20px rgba(211, 47, 47, 0.3)',
                '&::before': {
                  width: '300px',
                  height: '300px',
                },
              },
              transition: 'all 0.3s ease',
            }}
          >
            Cancel Scan
          </Button>
        </Fade>
      </Container>
    </Box>
  );
}