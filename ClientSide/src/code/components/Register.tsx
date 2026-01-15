import * as React from 'react';
import {
  Avatar,
  Button,
  CssBaseline,
  TextField,
  Grid,
  Box,
  Typography,
  Container,
  ThemeProvider,
  createTheme,
  Paper,
} from '@mui/material';
import BookIcon from '@mui/icons-material/Book';

const theme = createTheme();

const Register = ({ state }) => (
  <ThemeProvider theme={theme}>
    <Grid container justifyContent="center" style={{ marginBottom: 170 }}>
      <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6}>
        <Container component="main" maxWidth="xs">
          <CssBaseline />
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Avatar sx={{ m: 1, bgcolor: '#088F8F' }}>
              <BookIcon />
            </Avatar>
            <Typography component="h1" variant="h5">
              Sign up
            </Typography>
            <Box component="form" sx={{ mt: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    autoComplete="given-name"
                    name="firstName"
                    required
                    fullWidth
                    id="userName"
                    label="First Name"
                    autoFocus
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    fullWidth
                    id="lastName"
                    label="Last Name"
                    name="lastName"
                    autoComplete="family-name"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    id="userEmail"
                    label="Email Address"
                    name="email"
                    autoComplete="email"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    name="password"
                    label="Password"
                    type="password"
                    id="userPass"
                    autoComplete="new-password"
                  />
                </Grid>
              </Grid>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
                style={{ color: 'black', backgroundColor: '#088F8F' }}
                onClick={state.saveUser}
              >
                Sign Up
              </Button>
            </Box>
          </Box>
        </Container>
      </Grid>
    </Grid>
  </ThemeProvider>
);

export default Register;
