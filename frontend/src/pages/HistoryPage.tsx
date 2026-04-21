import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Card,
  Chip,
  TableContainer,
  Paper,
  Fade,
  Grow,
  Zoom,
  alpha,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import HomeIcon from '@mui/icons-material/Home';
import HistoryIcon from '@mui/icons-material/History';
import VisibilityIcon from '@mui/icons-material/Visibility';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
type ScanResult = 'Benign' | 'Malicious' | 'Suspicious';

export default function HistoryPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<{
  id: number;
  fileName: string;
  date: string;
  result: ScanResult;
  confidence: string;
  raw?: any;
}[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('scan_history');
      if (raw) {
        // Show newest scans first
        setHistory(JSON.parse(raw).reverse());
      }
    } catch (e) {
      console.error("Failed to load history", e);
    }
  }, []);

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('scan_history');
  };

  const getResultColor = (result: ScanResult): 'success' | 'error' | 'warning' | 'info' => {
    const colors : Record<ScanResult, 'success' | 'error' | 'warning'> = {
      Benign: 'success',
      Malicious: 'error',
      Suspicious: 'warning',
    };

    return colors[result] || 'info';
  };

  const viewReport = (scan: any) => {
    const rawData = scan.raw || {
      prediction: scan.result,
      confidence: typeof scan.confidence === 'string' ? scan.confidence.replace('%', '') : scan.confidence,
      fileName: scan.fileName || scan.name,
      hash: "Not Available (Legacy Scan)",
      permissions: [],
      insights: [],
      threats: [],
      size: "Unknown Size"
    };
    localStorage.setItem('last_scan_result', JSON.stringify(rawData));
    localStorage.setItem('temp_scan_name', scan.fileName || scan.name);
    navigate('/results');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 3, sm: 4, md: 5, lg: 6 },
        px: { xs: 2, sm: 3, md: 4 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Fade in timeout={800}>
          <Box sx={{ textAlign: 'center', mb: { xs: 4, sm: 5, md: 6 } }}>
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                color: 'primary.main',
                fontWeight: 800,
                letterSpacing: '-1px',
                fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem', lg: '3rem' },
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
              📜 Scan History
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                fontWeight: 400,
                mb: { xs: 2, sm: 2.5, md: 3 },
                fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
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
              Review your past malware detection scans
            </Typography>
            <Zoom in timeout={1000} style={{ transitionDelay: '400ms' }}>
              <Stack
                direction="row"
                spacing={1}
                justifyContent="center"
                flexWrap="wrap"
                sx={{ gap: { xs: 0.75, sm: 1 } }}
              >
                <Chip
                  icon={<HistoryIcon />}
                  label={`${history.length} Total Scans`}
                  color="primary"
                  variant="outlined"
                  size="small"
                  sx={{
                    fontSize: { xs: '0.75rem', sm: '0.8125rem' },
                    height: { xs: 26, sm: 30, md: 32 },
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.1)',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                />
              </Stack>
            </Zoom>
          </Box>
        </Fade>

        {/* Main Content Card */}
        <Grow in timeout={1000}>
          <Card
            elevation={0}
            sx={{
              mb: { xs: 3, sm: 3.5, md: 4 },
              borderRadius: { xs: 2, sm: 2.5, md: 3 },
              border: '1px solid',
              borderColor: 'divider',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                transform: { xs: 'translateY(-2px)', md: 'translateY(-4px)' },
              },
            }}
          >
            {history.length > 0 ? (
              <TableContainer component={Paper} elevation={0}>
                <Table sx={{ minWidth: { xs: 300, sm: 650 } }}>
                  <TableHead>
                    <TableRow 
                      sx={{ 
                        bgcolor: 'background.default',
                        '& th': {
                          animation: 'slideInFromTop 0.6s ease-out backwards',
                          '@keyframes slideInFromTop': {
                            '0%': {
                              opacity: 0,
                              transform: 'translateY(-10px)',
                            },
                            '100%': {
                              opacity: 1,
                              transform: 'translateY(0)',
                            },
                          },
                        },
                      }}
                    >
                      <TableCell
                        sx={{
                          fontWeight: 700,
                          fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                          color: 'text.primary',
                          py: { xs: 1.5, sm: 2 },
                          px: { xs: 2, sm: 2.5, md: 3 },
                          animationDelay: '0.1s',
                        }}
                      >
                        File Name
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 700,
                          fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                          color: 'text.primary',
                          py: { xs: 1.5, sm: 2 },
                          px: { xs: 2, sm: 2.5, md: 3 },
                          display: { xs: 'none', sm: 'table-cell' },
                          animationDelay: '0.2s',
                        }}
                      >
                        Date
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 700,
                          fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                          color: 'text.primary',
                          py: { xs: 1.5, sm: 2 },
                          px: { xs: 2, sm: 2.5, md: 3 },
                          animationDelay: '0.3s',
                        }}
                      >
                        Result
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 700,
                          fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                          color: 'text.primary',
                          py: { xs: 1.5, sm: 2 },
                          px: { xs: 2, sm: 2.5, md: 3 },
                          display: { xs: 'none', md: 'table-cell' },
                          animationDelay: '0.4s',
                        }}
                      >
                        Confidence
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{
                          fontWeight: 700,
                          fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                          color: 'text.primary',
                          py: { xs: 1.5, sm: 2 },
                          px: { xs: 2, sm: 2.5, md: 3 },
                          animationDelay: '0.5s',
                        }}
                      >
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {history.map((scan, index) => (
                      <TableRow
                        key={scan.id}
                        sx={{
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          borderBottom:
                            index === history.length - 1 ? 'none' : '1px solid',
                          borderColor: 'divider',
                          animation: `fadeInRow 0.5s ease-out ${0.6 + index * 0.1}s backwards`,
                          '@keyframes fadeInRow': {
                            '0%': {
                              opacity: 0,
                              transform: 'translateX(-20px)',
                            },
                            '100%': {
                              opacity: 1,
                              transform: 'translateX(0)',
                            },
                          },
                          '&:hover': {
                            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
                            transform: { xs: 'translateX(4px)', sm: 'translateX(6px)', md: 'translateX(8px)' },
                            '& .row-indicator': {
                              transform: 'scaleY(1)',
                            },
                          },
                        }}
                      >
                        <TableCell
                          sx={{
                            fontSize: { xs: '0.8rem', sm: '0.9rem', md: '0.95rem' },
                            fontWeight: 600,
                            py: { xs: 1.75, sm: 2 },
                            px: { xs: 2, sm: 2.5, md: 3 },
                            transition: 'all 0.3s ease',
                            position: 'relative',
                          }}
                        >
                          <Box 
                            className="row-indicator"
                            sx={{
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              height: '100%',
                              width: { xs: '3px', sm: '4px' },
                              bgcolor: (theme) =>
                                theme.palette[getResultColor(scan.result) as 'success' | 'error' | 'warning'].main,
                              transform: 'scaleY(0)',
                              transformOrigin: 'top',
                              transition: 'transform 0.3s ease',
                            }}
                          />
                          {scan.fileName || (scan as any).name}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: { xs: '0.8rem', sm: '0.9rem', md: '0.95rem' },
                            color: 'text.secondary',
                            py: { xs: 1.75, sm: 2 },
                            px: { xs: 2, sm: 2.5, md: 3 },
                            display: { xs: 'none', sm: 'table-cell' },
                          }}
                        >
                          {scan.date}
                        </TableCell>
                        <TableCell sx={{ py: { xs: 1.75, sm: 2 }, px: { xs: 2, sm: 2.5, md: 3 } }}>
                          <Chip
                            label={scan.result}
                            color={getResultColor(scan.result)}
                            size="small"
                            sx={{
                              fontWeight: 700,
                              fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' },
                              height: { xs: 20, sm: 22, md: 24 },
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                transform: 'scale(1.1)',
                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                              },
                            }}
                          />
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: { xs: '0.8rem', sm: '0.9rem', md: '0.95rem' },
                            fontWeight: 600,
                            color: 'text.secondary',
                            py: { xs: 1.75, sm: 2 },
                            px: { xs: 2, sm: 2.5, md: 3 },
                            display: { xs: 'none', md: 'table-cell' },
                          }}
                        >
                          {scan.confidence}
                        </TableCell>
                        <TableCell align="right" sx={{ py: { xs: 1.75, sm: 2 }, px: { xs: 2, sm: 2.5, md: 3 } }}>
                          <Tooltip title="View Detailed Report">
                            <IconButton 
                              color="primary" 
                              onClick={() => viewReport(scan)}
                              sx={{
                                transition: 'all 0.2s',
                                '&:hover': {
                                  transform: 'scale(1.15)',
                                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                                },
                              }}
                            >
                              <VisibilityIcon />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Box
                sx={{
                  textAlign: 'center',
                  py: { xs: 6, sm: 7, md: 8 },
                  px: { xs: 2.5, sm: 3 },
                  animation: 'fadeIn 1s ease-out',
                  '@keyframes fadeIn': {
                    '0%': { opacity: 0 },
                    '100%': { opacity: 1 },
                  },
                }}
              >
                <HistoryIcon
                  sx={{
                    fontSize: { xs: 60, sm: 70, md: 80 },
                    color: 'grey.300',
                    mb: { xs: 1.5, sm: 2 },
                    animation: 'float 3s ease-in-out infinite',
                    '@keyframes float': {
                      '0%, 100%': { transform: 'translateY(0px)' },
                      '50%': { transform: 'translateY(-10px)' },
                    },
                  }}
                />
                <Typography 
                  variant="h6" 
                  color="text.secondary" 
                  gutterBottom
                  sx={{ fontSize: { xs: '1.1rem', sm: '1.2rem', md: '1.25rem' } }}
                >
                  No scan history yet
                </Typography>
                <Typography 
                  variant="body2" 
                  color="text.secondary" 
                  sx={{ 
                    mb: { xs: 2.5, sm: 3 },
                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.875rem' }
                  }}
                >
                  Upload an APK file to start scanning
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => navigate('/home')}
                  startIcon={<HomeIcon />}
                  sx={{
                    px: { xs: 3, sm: 3.5, md: 4 },
                    py: { xs: 1.25, sm: 1.35, md: 1.5 },
                    fontSize: { xs: '0.9rem', sm: '0.95rem', md: '1rem' },
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  Go to Home
                </Button>
              </Box>
            )}
          </Card>
        </Grow>

        {/* Action Buttons */}
        {history.length > 0 && (
          <Fade in timeout={1200}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 1.5, sm: 2 }}
              justifyContent="center"
              sx={{ mb: { xs: 3, sm: 3.5, md: 4 } }}
            >
              <Button
                variant="outlined"
                size="large"
                startIcon={<DeleteOutlineIcon />}
                onClick={handleClearHistory}
                sx={{
                  px: { xs: 3, sm: 3.5, md: 4 },
                  py: { xs: 1.25, sm: 1.35, md: 1.5 },
                  borderWidth: 2,
                  fontWeight: 600,
                  fontSize: { xs: '0.9rem', sm: '0.95rem', md: '1rem' },
                  color: 'error.main',
                  borderColor: 'error.main',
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
                    bgcolor: 'error.light',
                    borderColor: 'error.dark',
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
                Clear History
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<HomeIcon />}
                onClick={() => navigate('/home')}
                sx={{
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
            </Stack>
          </Fade>
        )}

        {/* Footer */}
        <Fade in timeout={1400}>
          <Box
            sx={{
              textAlign: 'center',
              py: { xs: 2.5, sm: 3 },
              borderTop: '1px solid',
              borderColor: 'divider',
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
              Welcome to the <strong>Android Malware Detection</strong> platform, developed as a final-year project. This system analyzes APK files using AI-based techniques to detect potential threats and ensure application security.
            </Typography>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
}