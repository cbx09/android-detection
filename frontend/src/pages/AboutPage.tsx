import { 
  Container, 
  Typography, 
  Box, 
  Stack, 
  useTheme, 
  Card, 
  CardContent, 
  Chip,
  Fade,
  Grow,
  Zoom,
  alpha,
} from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DevicesIcon from '@mui/icons-material/Devices';
import CloudIcon from '@mui/icons-material/Cloud';

export default function AboutPage() {
  const theme = useTheme();

  const features = [
    {
      icon: <SecurityIcon sx={{ fontSize: { xs: 28, sm: 30, md: 32 }, color: 'primary.main' }} />,
      title: 'Hybrid Analysis',
      description: 'Combines robust Static Code Extraction with Deterministic Dynamic mapping.'
    },
    {
      icon: <SpeedIcon sx={{ fontSize: { xs: 28, sm: 30, md: 32 }, color: 'primary.main' }} />,
      title: 'Deep Learning Ensemble',
      description: 'Powered securely by Random Forest, SVM, XGBoost, and a Multi-Layer Neural Network.'
    },
    {
      icon: <CloudIcon sx={{ fontSize: { xs: 28, sm: 30, md: 32 }, color: 'primary.main' }} />,
      title: 'Cloud URL Scanner',
      description: 'Analyze online APK links securely on proxy servers without local virus risk.'
    },
    {
      icon: <VisibilityIcon sx={{ fontSize: { xs: 28, sm: 30, md: 32 }, color: 'primary.main' }} />,
      title: 'Explainable AI',
      description: 'Interactive transparency using SHAP (Shapley Additive exPlanations) for exact threat mapping.'
    }
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 3, sm: 4, md: 5, lg: 6 },
        px: { xs: 2, sm: 3, md: 4 },
        bgcolor: 'background.default',
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Hero Section */}
        <Fade in timeout={800}>
          <Box
            sx={{
              textAlign: 'center',
              mb: { xs: 4, sm: 5, md: 6 },
              maxWidth: '800px',
            }}
          >
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                color: 'primary.main',
                fontWeight: 800,
                letterSpacing: '-1.5px',
                fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem', lg: '3.5rem' },
                mb: { xs: 1.5, sm: 2 },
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
              🛡️ Android Malware Detection
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{
                fontWeight: 400,
                mb: { xs: 2, sm: 2.5, md: 3 },
                fontSize: { xs: '0.95rem', sm: '1.15rem', md: '1.35rem', lg: '1.5rem' },
                px: { xs: 2, sm: 3 },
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
              AI-Powered Security Analysis Platform
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              flexWrap="wrap"
              sx={{ 
                gap: { xs: 0.75, sm: 1 },
                animation: 'fadeIn 0.8s ease-out 0.4s backwards',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0 },
                  '100%': { opacity: 1 },
                },
              }}
            >
              <Zoom in timeout={1000} style={{ transitionDelay: '400ms' }}>
                <Chip 
                  label="Machine Learning" 
                  color="primary" 
                  variant="outlined"
                  sx={{
                    fontSize: { xs: '0.75rem', sm: '0.8125rem', md: '0.875rem' },
                    height: { xs: 26, sm: 30, md: 32 },
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.1)',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                />
              </Zoom>
              <Zoom in timeout={1000} style={{ transitionDelay: '500ms' }}>
                <Chip 
                  label="React" 
                  color="primary" 
                  variant="outlined"
                  sx={{
                    fontSize: { xs: '0.75rem', sm: '0.8125rem', md: '0.875rem' },
                    height: { xs: 26, sm: 30, md: 32 },
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.1)',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                />
              </Zoom>
              <Zoom in timeout={1000} style={{ transitionDelay: '600ms' }}>
                <Chip 
                  label="Python" 
                  color="primary" 
                  variant="outlined"
                  sx={{
                    fontSize: { xs: '0.75rem', sm: '0.8125rem', md: '0.875rem' },
                    height: { xs: 26, sm: 30, md: 32 },
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.1)',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                />
              </Zoom>
              <Zoom in timeout={1000} style={{ transitionDelay: '700ms' }}>
                <Chip 
                  label="98.1% Accuracy" 
                  color="success"
                  sx={{
                    fontSize: { xs: '0.75rem', sm: '0.8125rem', md: '0.875rem' },
                    height: { xs: 26, sm: 30, md: 32 },
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.1)',
                      boxShadow: '0 4px 12px rgba(46, 125, 50, 0.3)',
                    },
                  }}
                />
              </Zoom>
            </Stack>
          </Box>
        </Fade>

        {/* Main Content Card */}
        <Grow in timeout={1000}>
          <Card
            elevation={0}
            sx={{
              width: '100%',
              maxWidth: '900px',
              mb: { xs: 3, sm: 3.5, md: 4 },
              bgcolor: 'background.paper',
              borderRadius: { xs: 2, sm: 2.5, md: 3 },
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                transform: { xs: 'translateY(-2px)', md: 'translateY(-4px)' },
              },
            }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 3.5, md: 5 } }}>
              {/* About Section */}
              <Fade in timeout={1200}>
                <Box>
                  <Typography
                    variant="h4"
                    gutterBottom
                    sx={{
                      color: 'text.primary',
                      fontWeight: 700,
                      mb: { xs: 2, sm: 2.5, md: 3 },
                      fontSize: { xs: '1.35rem', sm: '1.65rem', md: '2rem' },
                    }}
                  >
                    About the Project
                  </Typography>
                  <Typography
                    variant="body1"
                    paragraph
                    sx={{
                      color: 'text.primary',
                      lineHeight: 1.8,
                      mb: { xs: 2, sm: 2.5, md: 3 },
                      fontSize: { xs: '0.9rem', sm: '0.95rem', md: '1rem' },
                    }}
                  >
                    Welcome to the <strong>Android Malware Detection</strong> platform, developed as a final-year project. This system analyzes APK files using AI-based techniques to detect potential threats and ensure application security.
                    {' '}into an accessible, user-friendly interface.
                  </Typography>
                  <Typography
                    variant="body1"
                    paragraph
                    sx={{
                      color: 'text.primary',
                      lineHeight: 1.8,
                      mb: { xs: 3, sm: 3.5, md: 4 },
                      fontSize: { xs: '0.9rem', sm: '0.95rem', md: '1rem' },
                    }}
                  >
                    Built with <strong>React</strong> and <strong>Material-UI</strong>, this platform integrates
                    a <strong>Python FastAPI</strong> backend using <strong>Scikit-learn</strong>, <strong>XGBoost</strong>,
                    <strong>Deep Learning (MLP)</strong>,
                    and <strong>Androguard</strong> to analyze APK files with a{' '}
                    <strong style={{ color: theme.palette.primary.main }}>Hybrid Soft-Voting Ensemble</strong>,
                    trained on extensive standard datasets seamlessly.
                  </Typography>
                </Box>
              </Fade>

              {/* Features Grid */}
              <Fade in timeout={1400}>
                <Box>
                  <Typography
                    variant="h5"
                    gutterBottom
                    sx={{
                      color: 'text.primary',
                      fontWeight: 700,
                      mb: { xs: 2, sm: 2.5, md: 3 },
                      mt: { xs: 3, sm: 4, md: 5 },
                      fontSize: { xs: '1.15rem', sm: '1.35rem', md: '1.5rem' },
                    }}
                  >
                    Key Features
                  </Typography>
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                      gap: { xs: 2, sm: 2.5, md: 3 },
                      mb: { xs: 3, sm: 3.5, md: 4 },
                    }}
                  >
                    {features.map((feature, index) => (
                      <Grow 
                        in 
                        timeout={1000} 
                        style={{ transitionDelay: `${800 + index * 150}ms` }}
                        key={index}
                      >
                        <Box
                          sx={{
                            p: { xs: 2, sm: 2.5, md: 3 },
                            borderRadius: 2,
                            bgcolor: 'background.default',
                            border: '1px solid',
                            borderColor: 'divider',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            position: 'relative',
                            '&::before': {
                              content: '""',
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              right: 0,
                              height: '4px',
                              bgcolor: 'primary.main',
                              transform: 'scaleX(0)',
                              transformOrigin: 'left',
                              transition: 'transform 0.3s ease',
                            },
                            '&:hover': {
                              transform: { xs: 'translateY(-4px)', sm: 'translateY(-6px)', md: 'translateY(-8px)' },
                              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
                              borderColor: 'primary.main',
                              '&::before': {
                                transform: 'scaleX(1)',
                              },
                              '& .feature-icon': {
                                transform: 'scale(1.2) rotate(5deg)',
                              },
                            },
                          }}
                        >
                          <Box 
                            className="feature-icon"
                            sx={{ 
                              mb: { xs: 1.5, sm: 2 },
                              transition: 'transform 0.3s ease',
                            }}
                          >
                            {feature.icon}
                          </Box>
                          <Typography
                            variant="h6"
                            gutterBottom
                            sx={{ 
                              fontWeight: 600, 
                              fontSize: { xs: '1rem', sm: '1.05rem', md: '1.1rem' }
                            }}
                          >
                            {feature.title}
                          </Typography>
                          <Typography 
                            variant="body2" 
                            color="text.secondary"
                            sx={{ fontSize: { xs: '0.85rem', sm: '0.875rem' } }}
                          >
                            {feature.description}
                          </Typography>
                        </Box>
                      </Grow>
                    ))}
                  </Box>
                </Box>
              </Fade>

              {/* Getting Started */}
              <Fade in timeout={1600}>
                <Box>
                  <Typography
                    variant="h5"
                    gutterBottom
                    sx={{
                      color: 'text.primary',
                      fontWeight: 700,
                      mb: { xs: 1.5, sm: 2 },
                      mt: { xs: 3, sm: 4, md: 5 },
                      fontSize: { xs: '1.15rem', sm: '1.35rem', md: '1.5rem' },
                    }}
                  >
                    Getting Started
                  </Typography>
                  <Box
                    sx={{
                      p: { xs: 2, sm: 2.5, md: 3 },
                      borderRadius: 2,
                      bgcolor: 'background.default',
                      border: '1px solid',
                      borderColor: 'divider',
                      mb: { xs: 3, sm: 3.5, md: 4 },
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        bgcolor: (theme) => alpha(theme.palette.primary.main, 0.03),
                        borderColor: 'primary.main',
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ 
                        lineHeight: 1.8, 
                        fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' }
                      }}
                    >
                      Install dependencies with <code style={{ 
                        padding: '2px 6px',
                        borderRadius: '4px',
                        backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                        fontFamily: 'monospace',
                        fontSize: '0.8rem'
                      }}>npm install</code>, and run with <code style={{ 
                        padding: '2px 6px',
                        borderRadius: '4px',
                        backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                        fontFamily: 'monospace',
                        fontSize: '0.8rem'
                      }}>npm start</code>. Upload a sample APK to test the detection pipeline.
                    </Typography>
                  </Box>
                </Box>
              </Fade>

              {/* Action Buttons */}
              <Fade in timeout={1800}>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={{ xs: 1.5, sm: 2 }}
                  justifyContent="center"
                  sx={{ mt: { xs: 3, sm: 3.5, md: 4 } }}
                >
                </Stack>
              </Fade>
            </CardContent>
          </Card>
        </Grow>

        {/* Footer */}
        <Fade in timeout={2000}>
          <Box
            sx={{
              textAlign: 'center',
              py: { xs: 2.5, sm: 3 },
              borderTop: '1px solid',
              borderColor: 'divider',
              maxWidth: '900px',
              width: '100%',
            }}
          >
            <Typography 
              variant="body2" 
              color="text.secondary" 
              sx={{ 
                lineHeight: 1.8,
                fontSize: { xs: '0.85rem', sm: '0.875rem' }
              }}
            >
              © 2026 Android Malware Detection | Developed as a Final-Year Project
            </Typography>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
}