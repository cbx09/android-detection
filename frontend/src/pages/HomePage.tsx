import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Card,
  CardContent,
  Stack,
  Chip,
  alpha,
  Fade,
  Grow,
  Zoom,
  Snackbar,
  Alert,
  CircularProgress,
  TextField,
  Divider,
} from '@mui/material';
import { 
  CheckCircle, 
  Warning, 
  Error,
  CloudUpload,
  FolderOpen,
  TrendingUp,
  Link as LinkIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';

// Helper to get status config
const getStatusConfig = (status: any) => {
  const configs = {
    safe: {
      color: 'success',
      icon: <CheckCircle />,
      label: 'SAFE',
      bgColor: 'success.light',
    },
    risk: {
      color: 'warning',
      icon: <Warning />,
      label: 'RISK DETECTED',
      bgColor: 'warning.light',
    },
    threat: {
      color: 'error',
      icon: <Error />,
      label: 'THREAT FOUND',
      bgColor: 'error.light',
    },
  };
  return configs[status as keyof typeof configs] || configs.safe;
};

export default function HomePage() {
  const navigate = useNavigate();
  const [recentScans, setRecentScans] = useState<any[]>([]);
  const [urlInput, setUrlInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [batchProgress, setBatchProgress] = useState(0);
  const [totalBatch, setTotalBatch] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('scan_history');
      if (raw) {
        const hist = JSON.parse(raw);
        setRecentScans(hist.slice(-3).reverse());
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const API_BASE = (import.meta as any)?.env?.VITE_API_BASE_URL || 'http://localhost:8000';

  const onDrop = async (acceptedFiles: File[], fileRejections: any[]) => {
    if (fileRejections && fileRejections.length > 0) {
       setErrorMsg("The selected file exceeds the maximum allowed limit of 100 MB.");
       return;
    }
    if (!acceptedFiles || acceptedFiles.length === 0) return;
    
    if (acceptedFiles.length === 1) {
      const file = acceptedFiles[0];
      localStorage.setItem('temp_scan_name', file.name);
      navigate('/loading');

      try {
        const form = new FormData();
        form.append('file', file, file.name);

        const res = await fetch(`${API_BASE.replace(/\/$/, '')}/predict_apk`, {
          method: 'POST',
          body: form,
        });

        if (!res.ok) {
          const txt = await res.text();
          console.error('Prediction failed', txt);
          localStorage.setItem('last_scan_result', JSON.stringify({ error: txt }));
          navigate('/results');
          return;
        }

        const data = await res.json();
        data.fileName = file.name;
        localStorage.setItem('last_scan_result', JSON.stringify(data));

        try {
          const hist = JSON.parse(localStorage.getItem('scan_history') || '[]');
          const statusMap: Record<string, string> = {
            'Malicious': 'threat',
            'Benign': 'safe',
            'Suspicious': 'risk'
          };
          hist.push({
            id: Date.now(),
            name: file.name,
            fileName: file.name,
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString(),
            status: statusMap[data.prediction] || 'safe',
            result: data.prediction,
            confidence: data.confidence ? `${data.confidence}%` : 'N/A',
            size: data.size ? `${data.size} MB` : `${(file.size / (1024*1024)).toFixed(2)} MB`,
            raw: data,
          });
          localStorage.setItem('scan_history', JSON.stringify(hist));
        } catch (e) {
          console.error(e);
        }

        navigate('/results');
      } catch (err) {
        console.error('Upload error', err);
        localStorage.setItem('last_scan_result', JSON.stringify({ error: String(err) }));
        navigate('/results');
      }
      return;
    }

    // --- BATCH SCAN LOGIC ---
    setTotalBatch(acceptedFiles.length);
    setBatchProgress(0);

    let hist: any[] = [];
    try {
      hist = JSON.parse(localStorage.getItem('scan_history') || '[]');
    } catch (e) {}

    for (let i = 0; i < acceptedFiles.length; i++) {
        const file = acceptedFiles[i];
        setBatchProgress(i + 1);

        try {
          const form = new FormData();
          form.append('file', file, file.name);

          const res = await fetch(`${API_BASE.replace(/\/$/, '')}/predict_apk`, {
            method: 'POST',
            body: form,
          });

          if (res.ok) {
            const data = await res.json();
            const statusMap: Record<string, string> = {
              'Malicious': 'threat',
              'Benign': 'safe',
              'Suspicious': 'risk'
            };
            hist.push({
              id: Date.now() + i,
              name: file.name,
              fileName: file.name,
              date: new Date().toLocaleDateString(),
              time: new Date().toLocaleTimeString(),
              status: statusMap[data.prediction] || 'safe',
              result: data.prediction,
              confidence: data.confidence ? `${data.confidence}%` : 'N/A',
              size: data.size ? `${data.size} MB` : `${(file.size / (1024*1024)).toFixed(2)} MB`,
              raw: data,
            });
          }
        } catch (err) {
          console.error(`Error scanning ${file.name}`, err);
        }
    }
    
    // Save bulk changes
    localStorage.setItem('scan_history', JSON.stringify(hist));
    setTotalBatch(0);
    setBatchProgress(0);
    navigate('/history');
  };

  const handleUrlScan = async () => {
    if (!urlInput.trim() || !urlInput.startsWith('http')) return;
    
    const filename = urlInput.split('/').pop() || 'url_download.apk';
    localStorage.setItem('temp_scan_name', filename);
    navigate('/loading');
    
    try {
      const res = await fetch(`${API_BASE.replace(/\/$/, '')}/predict_url`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: urlInput }),
      });

      if (!res.ok) {
        const txt = await res.text();
        console.error('Prediction failed', txt);
        localStorage.setItem('last_scan_result', JSON.stringify({ error: txt }));
        navigate('/results');
        return;
      }

      const data = await res.json();
      data.fileName = filename;
      localStorage.setItem('last_scan_result', JSON.stringify(data));

      try {
        const hist = JSON.parse(localStorage.getItem('scan_history') || '[]');
        const statusMap: Record<string, string> = {
          'Malicious': 'threat',
          'Benign': 'safe',
          'Suspicious': 'risk'
        };
        hist.push({
          id: Date.now(),
          name: filename,
          fileName: filename,
          date: new Date().toLocaleDateString(),
          time: new Date().toLocaleTimeString(),
          status: statusMap[data.prediction] || 'safe',
          result: data.prediction,
          confidence: data.confidence ? `${data.confidence}%` : 'N/A',
          size: data.size ? `${data.size} MB` : `Unknown MB`,
          raw: data,
        });
        localStorage.setItem('scan_history', JSON.stringify(hist));
      } catch (e) {
        console.error(e);
      }

      navigate('/results');
    } catch (err) {
      console.error('URL Scan error', err);
      localStorage.setItem('last_scan_result', JSON.stringify({ error: String(err) }));
      navigate('/results');
    }
  };

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    noClick: false, // ensures both drag-drop zone AND the button can trigger it
    accept: { 'application/vnd.android.package-archive': ['.apk'] },
    maxSize: 100 * 1024 * 1024,
  });

  // Replaced dummy navigator with file picker action
  const handleScanStart = () => open();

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
                fontSize: { 
                  xs: '1.75rem', 
                  sm: '2.25rem', 
                  md: '2.75rem',
                  lg: '3.5rem'
                },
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
              🛡️ Secure Your Android Apps
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                fontWeight: 400,
                mb: { xs: 2, sm: 2.5, md: 3 },
                fontSize: { 
                  xs: '0.95rem', 
                  sm: '1.1rem', 
                  md: '1.25rem',
                  lg: '1.4rem'
                },
                px: { xs: 2, sm: 4, md: 6 },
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
              Advanced AI-powered malware detection in seconds
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              flexWrap="wrap"
              sx={{ 
                gap: { xs: 0.5, sm: 1 },
                animation: 'fadeIn 0.8s ease-out 0.4s backwards',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0 },
                  '100%': { opacity: 1 },
                },
              }}
            >
              <Zoom in timeout={1000} style={{ transitionDelay: '400ms' }}>
                <Chip 
                  label="98.1% Accuracy" 
                  color="success" 
                  size="small"
                  sx={{ 
                    fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8125rem' },
                    height: { xs: 24, sm: 28, md: 32 }
                  }}
                />
              </Zoom>
              <Zoom in timeout={1000} style={{ transitionDelay: '500ms' }}>
                <Chip 
                  label="Hybrid Analysis" 
                  color="primary" 
                  variant="outlined" 
                  size="small"
                  sx={{ 
                    fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8125rem' },
                    height: { xs: 24, sm: 28, md: 32 }
                  }}
                />
              </Zoom>
              <Zoom in timeout={1000} style={{ transitionDelay: '600ms' }}>
                <Chip 
                  label="Up to 100MB" 
                  color="primary" 
                  variant="outlined" 
                  size="small"
                  sx={{ 
                    fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8125rem' },
                    height: { xs: 24, sm: 28, md: 32 }
                  }}
                />
              </Zoom>
            </Stack>
          </Box>
        </Fade>

        {/* Upload Section */}
        <Grow in timeout={1000}>
          <Card
            elevation={0}
            sx={{
              mb: { xs: 4, sm: 5, md: 6 },
              borderRadius: { xs: 2, sm: 2.5, md: 3 },
              border: '1px solid',
              borderColor: 'divider',
              overflow: 'hidden',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                transform: { xs: 'translateY(-2px)', md: 'translateY(-4px)' },
              },
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
              <Box
                {...getRootProps()}
                sx={{
                  border: '3px dashed',
                  borderColor: isDragActive ? 'primary.main' : 'grey.300',
                  borderRadius: { xs: 2, sm: 2.5, md: 3 },
                  p: { xs: 3, sm: 4, md: 6 },
                  textAlign: 'center',
                  bgcolor: isDragActive 
                    ? (theme) => alpha(theme.palette.primary.main, 0.05)
                    : 'background.paper',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: (theme) => 
                      `linear-gradient(90deg, transparent, ${alpha(theme.palette.primary.main, 0.1)}, transparent)`,
                    transition: 'left 0.5s ease',
                  },
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.03),
                    transform: { 
                      xs: 'translateY(-2px) scale(1.005)',
                      sm: 'translateY(-3px) scale(1.008)',
                      md: 'translateY(-4px) scale(1.01)'
                    },
                    boxShadow: `0 12px 40px ${alpha('#000', 0.1)}`,
                    '&::before': {
                      left: '100%',
                    },
                  },
                  '&:active': {
                    transform: 'translateY(-2px) scale(0.99)',
                  },
                }}
              >
                  <input {...getInputProps()} />
                  {totalBatch > 0 ? (
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <CircularProgress size={60} thickness={4} sx={{ color: 'primary.main', mb: 3 }} />
                      <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}>
                        Batch Scanning in Progress
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        Processing file {batchProgress} of {totalBatch}...
                      </Typography>
                    </Box>
                  ) : (
                    <>
                      <CloudUpload
                        sx={{
                          fontSize: { xs: 50, sm: 60, md: 70, lg: 80 },
                          color: isDragActive ? 'primary.main' : 'grey.400',
                          mb: { xs: 1.5, sm: 2 },
                          transition: 'all 0.4s ease',
                          animation: isDragActive 
                            ? 'bounce 0.6s ease infinite' 
                            : 'float 3s ease-in-out infinite',
                          '@keyframes float': {
                            '0%, 100%': { transform: 'translateY(0px)' },
                            '50%': { transform: 'translateY(-10px)' },
                          },
                          '@keyframes bounce': {
                            '0%, 100%': { transform: 'translateY(0px) scale(1)' },
                            '50%': { transform: 'translateY(-15px) scale(1.1)' },
                          },
                        }}
                      />
                      <Typography
                        variant="h5"
                        component="p"
                        gutterBottom
                        sx={{
                          fontWeight: 700,
                          color: isDragActive ? 'primary.main' : 'text.primary',
                          fontSize: { 
                            xs: '1.1rem', 
                            sm: '1.25rem', 
                            md: '1.4rem',
                            lg: '1.5rem'
                          },
                          transition: 'all 0.3s ease',
                          mb: { xs: 0.5, sm: 1 },
                        }}
                      >
                        {isDragActive ? 'Drop your APK files here' : 'Drop APK files here'}
                      </Typography>
                      <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ 
                          mb: { xs: 0.5, sm: 1 }, 
                          fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' },
                          px: { xs: 2, sm: 4 }
                        }}
                      >
                        Drag & drop multiple APK files and wait for results
                      </Typography>
                    </>
                  )}
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{
                    display: 'inline-block',
                    fontWeight: 500,
                    mt: { xs: 1.5, sm: 2 },
                    px: { xs: 1.5, sm: 2 },
                    py: { xs: 0.75, sm: 1 },
                    bgcolor: 'background.default',
                    borderRadius: 1,
                    transition: 'all 0.3s ease',
                    fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8rem' },
                  }}
                >
                  Supported: .apk files • Maximum size: 100MB
                </Typography>
              </Box>


              
              <Divider sx={{ my: { xs: 3, sm: 4 }, opacity: 0.6 }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, px: 2 }}>
                  OR SCAN FROM URL
                </Typography>
              </Divider>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center" justifyContent="center">
                <TextField
                  fullWidth
                  placeholder="Paste direct APK link (e.g. Google Drive/Dropbox)"
                  variant="outlined"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  size="medium"
                  InputProps={{
                    startAdornment: <LinkIcon color="action" sx={{ mr: 1 }} />,
                    sx: { borderRadius: 2 }
                  }}
                  sx={{ maxWidth: { sm: 400, md: 500 } }}
                />
                <Button 
                  variant="contained" 
                  size="large" 
                  onClick={handleUrlScan}
                  disabled={!urlInput.trim().startsWith('http')}
                  sx={{ 
                    whiteSpace: 'nowrap', 
                    borderRadius: 2,
                    px: 4, 
                    py: 1.5,
                    boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
                    '&:hover': {
                      transform: 'translateY(-1px)',
                      boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
                    }
                  }}
                >
                  Scan URL
                </Button>
              </Stack>
              
            </CardContent>
          </Card>
        </Grow>

        {/* Recent Scans Section */}
        <Fade in timeout={1200}>
          <Box sx={{ mb: { xs: 3, sm: 4 } }}>
            <Typography
              variant="h4"
              component="h2"
              gutterBottom
              sx={{
                color: 'text.primary',
                fontWeight: 700,
                mb: { xs: 2, sm: 2.5, md: 3 },
                fontSize: { 
                  xs: '1.4rem', 
                  sm: '1.6rem', 
                  md: '1.85rem',
                  lg: '2rem'
                },
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 0.75, sm: 1 },
              }}
            >
              <TrendingUp sx={{ fontSize: { xs: '1.4rem', sm: '1.6rem', md: '1.85rem', lg: '2rem' } }} />
              Recent Scans
            </Typography>

            <Card
              elevation={0}
              sx={{
                borderRadius: { xs: 2, sm: 2.5, md: 3 },
                border: '1px solid',
                borderColor: 'divider',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                },
              }}
            >
              <List sx={{ p: 0 }}>
                {recentScans.map((scan, index) => {
                  const statusConfig = getStatusConfig(scan.status);
                  return (
                    <Grow 
                      in 
                      timeout={1000} 
                      style={{ transitionDelay: `${800 + index * 150}ms` }}
                      key={index}
                    >
                      <ListItem
                        sx={{
                          py: { xs: 2, sm: 2.25, md: 2.5 },
                          px: { xs: 2, sm: 2.5, md: 3 },
                          borderBottom:
                            index < recentScans.length - 1 ? '1px solid' : 'none',
                          borderColor: 'divider',
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          position: 'relative',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            height: '100%',
                            width: { xs: '3px', sm: '4px' },
                            bgcolor: 'primary.main',
                            transform: 'scaleY(0)',
                            transformOrigin: 'top',
                            transition: 'transform 0.3s ease',
                          },
                          '&:hover': {
                            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
                            transform: { xs: 'translateX(4px)', sm: 'translateX(6px)', md: 'translateX(8px)' },
                            '&::before': {
                              transform: 'scaleY(1)',
                            },
                            '& .scan-icon': {
                              transform: 'rotate(360deg) scale(1.2)',
                            },
                          },
                        }}
                      >
                        <ListItemIcon
                          className="scan-icon"
                          sx={{
                            color: `${statusConfig.color}.main`,
                            minWidth: { xs: 36, sm: 44, md: 56 },
                            transition: 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                            '& .MuiSvgIcon-root': {
                              fontSize: { xs: 24, sm: 28, md: 32 },
                            },
                          }}
                        >
                          {statusConfig.icon}
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography
                              variant="body1"
                              sx={{
                                fontWeight: 600,
                                fontSize: { xs: '0.9rem', sm: '0.95rem', md: '1rem' },
                                transition: 'color 0.3s ease',
                              }}
                            >
                              {scan.name}
                            </Typography>
                          }
                          secondary={
                            <Stack 
                              direction="row" 
                              spacing={1} 
                              alignItems="center" 
                              sx={{ mt: 0.5 }}
                            >
                              <Chip
                                label={statusConfig.label}
                                size="small"
                                color={statusConfig.color as any}
                                sx={{
                                  height: { xs: 18, sm: 20 },
                                  fontSize: { xs: '0.65rem', sm: '0.7rem' },
                                  fontWeight: 700,
                                  transition: 'all 0.3s ease',
                                  '&:hover': {
                                    transform: 'scale(1.05)',
                                  },
                                }}
                              />
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                              >
                                {scan.size}
                              </Typography>
                            </Stack>
                          }
                          secondaryTypographyProps={{
                            component: 'div',
                          }}
                        />
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            fontWeight: 500,
                            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' },
                            textAlign: 'right',
                            minWidth: { xs: 50, sm: 65, md: 80 },
                            transition: 'all 0.3s ease',
                          }}
                        >
                          {scan.time}
                        </Typography>
                      </ListItem>
                    </Grow>
                  );
                })}
              </List>
            </Card>

            {/* Empty State Message */}
            <Box sx={{ textAlign: 'center', mt: { xs: 2, sm: 2.5, md: 3 } }}>
              <Typography 
                variant="body2" 
                color="text.secondary"
                sx={{
                  fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.875rem' },
                  px: { xs: 2, sm: 4 },
                  animation: 'pulse 2s ease-in-out infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { opacity: 0.6 },
                    '50%': { opacity: 1 },
                  },
                }}
              >
                Upload an APK file to start your first security scan
              </Typography>
            </Box>
          </Box>
        </Fade>
      </Container>
      
      <Snackbar open={!!errorMsg} autoHideDuration={6000} onClose={() => setErrorMsg(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setErrorMsg(null)} severity="error" sx={{ width: '100%', fontSize: '1rem', fontWeight: 600 }}>
          {errorMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}