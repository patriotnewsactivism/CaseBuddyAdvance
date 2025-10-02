import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Typography,
  Container,
  Paper,
  useTheme,
} from '@mui/material';
import {
  SentimentDissatisfied as SentimentDissatisfiedIcon,
  Gavel as GavelIcon,
} from '@mui/icons-material';

const NotFound = () => {
  const theme = useTheme();
  
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Box
        sx={{
          backgroundColor: theme.palette.primary.main,
          py: 2,
          px: 3,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <GavelIcon sx={{ color: 'white', mr: 1 }} />
        <Typography variant="h6" component="div" sx={{ color: 'white', fontWeight: 'bold' }}>
          CaseBuddy
        </Typography>
      </Box>
      
      <Container component="main" maxWidth="md" sx={{ mt: 8, mb: 4 }}>
        <Paper
          elevation={3}
          sx={{
            p: 6,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            borderRadius: 2,
          }}
        >
          <SentimentDissatisfiedIcon sx={{ fontSize: 100, color: theme.palette.text.secondary, mb: 2 }} />
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            404
          </Typography>
          <Typography variant="h5" component="h2" gutterBottom>
            Page Not Found
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4, textAlign: 'center', maxWidth: 500 }}>
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Button
              component={RouterLink}
              to="/"
              variant="contained"
              color="primary"
              size="large"
            >
              Go to Dashboard
            </Button>
            <Button
              component="a"
              href="mailto:support@casebuddy.com"
              variant="outlined"
              color="primary"
              size="large"
            >
              Contact Support
            </Button>
          </Box>
        </Paper>
        
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} CaseBuddy. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default NotFound;