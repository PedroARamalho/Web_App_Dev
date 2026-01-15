import * as React from 'react';
import { useState } from 'react';
import {
  Avatar,
  Button,
  CssBaseline,
  TextField,
  FormControlLabel,
  Checkbox,
  Link,
  Grid,
  Box,
  Typography,
  Paper,
  ThemeProvider,
  createTheme,
} from '@mui/material';
import BookIcon from '@mui/icons-material/Book';

const theme = createTheme();

const Login = ({ state }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const logged = await state.loginUser(email, password);
    if (logged) {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      await state.showWelcomeView();
    }
    event.target.reset();
  };

  return (
    <ThemeProvider theme={theme}>
      <Grid container justifyContent="center" style={{ marginBottom: 170 }}>
        <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6}>
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Avatar sx={{ m: 1, bgcolor: '#088F8F' }}>
              <BookIcon />
            </Avatar>
            <Typography component="h1" variant="h5">
              Login
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
              <TextField
                margin="normal"
                required
                fullWidth
                id="email"
                label="Email Address"
                name="email"
                autoComplete="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type="password"
                id="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <FormControlLabel
                control={<Checkbox style={{ color: '#088F8F' }} />}
                label="Remember me"
              />
              <Button
                type="submit"
                variant="contained"
                fullWidth
                style={{ color: 'black', backgroundColor: '#088F8F', marginTop: 45 }}
                onClick={state.showWelcomeView}
              >
                Login
              </Button>
              <Grid container justifyContent="flex-end">
                <Grid item>
                  <Link href="#" variant="body2" onClick={() => state.showRegister()}>
                    {'Don\'t have an account? Sign Up'}
                  </Link>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
};

export default Login;
