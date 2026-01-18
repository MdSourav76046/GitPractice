'use client';
import { Avatar, Box, Button, Container, CssBaseline, TextField, Grid, Typography } from "@mui/material";
import Image from "next/image";
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { SubmitHandler, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

interface LoginFormData {
    email: string;
    password: string;
}

export default function LoginPage() {
    const router = useRouter();

    const { 
        register, 
        handleSubmit, 
        formState: { errors } 
    } = useForm<LoginFormData>();

    const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
        console.log(data);
        // After successful login, navigate to home page
        router.push('/');
    };

    return (
        <Container 
            component="main" 
            maxWidth="xs" 
            sx={{ 
                padding: 2, 
                border: 1, 
                borderColor: 'gray.300', 
                borderRadius: 2, 
                boxShadow: 1, 
                mt: 15 
            }} 
        >
            <Typography variant="h4" component="h1" sx={{ textAlign: 'center', mb: 2 }}>Login</Typography>
            <Box component="form" noValidate onSubmit={handleSubmit(onSubmit as any)} sx={{ mt: 1 }}>
                <Grid container spacing={2}>
                    <Grid size={12}>
                        <TextField 
                            {...register('email')}
                            fullWidth
                            id="email"
                            label="Email Address"
                            name="email"
                            autoComplete="email"
                            autoFocus
                            variant="outlined"
                            error={!!errors.email}
                            helperText={errors.email?.message ?? ''}
                        />
                    </Grid>
                    
                    <Grid size={12}>
                        <TextField 
                            {...register('password')}
                            fullWidth
                            id="password"
                            label="Password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            variant="outlined"
                            error={!!errors.password}
                            helperText={errors.password?.message ?? ''}
                        />
                    </Grid>
                </Grid>
                <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 2 }}>
                    Login
                </Button>
            </Box>
        </Container>
    );
}



