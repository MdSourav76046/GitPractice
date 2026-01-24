'use client';

import Link from 'next/link';
import Image from 'next/image';
import { 
    AppBar, 
    Toolbar, 
    Box, 
    Button, 
    Typography,
    Container,
    useScrollTrigger,
    Slide
} from '@mui/material';
import { Home, Info, ContactMail, Login } from '@mui/icons-material';

function HideOnScroll({ children }: { children: React.ReactElement }) {
    const trigger = useScrollTrigger();
    return (
        <Slide appear={false} direction="down" in={!trigger}>
            {children}
        </Slide>
    );
}

export default function Header() {
    return (
        <HideOnScroll>
            <AppBar 
                position="fixed" 
                elevation={0}
                sx={{ 
                    background: 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e293b 100%)',
                    backdropFilter: 'blur(10px)',
                    borderBottom: '1px solid rgba(30, 58, 138, 0.3)',
                }}
            >
                <Container maxWidth="xl">
                    <Toolbar 
                        sx={{ 
                            justifyContent: 'space-between',
                            py: 1,
                        }}
                    >
                        {/* Logo Section */}
                        <Box 
                            sx={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: 1.5,
                                cursor: 'pointer',
                                transition: 'transform 0.2s',
                                '&:hover': {
                                    transform: 'scale(1.05)',
                                }
                            }}
                            component={Link}
                            href="/"
                        >
                            <Box
                                sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: '12px',
                                    background: 'rgba(255, 255, 255, 0.95)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(30, 64, 175, 0.4)',
                                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                                }}
                            >
                                <Image 
                                    src="/assets/images/logo.png" 
                                    alt="logo" 
                                    width={32} 
                                    height={32}
                                    style={{ 
                                        borderRadius: '8px',
                                        filter: 'brightness(1) contrast(1.1)',
                                    }}
                                />
                            </Box>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 700,
                                    background: 'linear-gradient(45deg, #60a5fa 0%, #3b82f6 50%, #2563eb 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    display: { xs: 'none', sm: 'block' },
                                }}
                            >
                                EduHub
                            </Typography>
                        </Box>

                        {/* Navigation Links */}
                        <Box 
                            sx={{ 
                                display: 'flex', 
                                gap: 1,
                                alignItems: 'center',
                            }}
                        >
                            <Button
                                component={Link}
                                href="/"
                                startIcon={<Home />}
                                sx={{
                                    color: 'rgba(203, 213, 225, 0.9)',
                                    fontWeight: 500,
                                    px: 2,
                                    py: 1,
                                    borderRadius: '10px',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        background: 'rgba(30, 64, 175, 0.25)',
                                        color: '#60a5fa',
                                        transform: 'translateY(-2px)',
                                    },
                                }}
                            >
                                Home
                            </Button>
                            <Button
                                component={Link}
                                href="/about"
                                startIcon={<Info />}
                                sx={{
                                    color: 'rgba(203, 213, 225, 0.9)',
                                    fontWeight: 500,
                                    px: 2,
                                    py: 1,
                                    borderRadius: '10px',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        background: 'rgba(30, 64, 175, 0.25)',
                                        color: '#60a5fa',
                                        transform: 'translateY(-2px)',
                                    },
                                }}
                            >
                                About
                            </Button>
                            <Button
                                component={Link}
                                href="/contact"
                                startIcon={<ContactMail />}
                                sx={{
                                    color: 'rgba(203, 213, 225, 0.9)',
                                    fontWeight: 500,
                                    px: 2,
                                    py: 1,
                                    borderRadius: '10px',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        background: 'rgba(30, 64, 175, 0.25)',
                                        color: '#60a5fa',
                                        transform: 'translateY(-2px)',
                                    },
                                }}
                            >
                                Contact
                            </Button>
                            <Button
                                component={Link}
                                href="/login"
                                variant="contained"
                                startIcon={<Login />}
                                sx={{
                                    background: 'rgba(255, 255, 255, 0.08)',
                                    backdropFilter: 'blur(12px)',
                                    WebkitBackdropFilter: 'blur(12px)',
                                    color: 'rgba(226, 232, 240, 0.95)',
                                    fontWeight: 600,
                                    px: 3,
                                    py: 1,
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255, 255, 255, 0.18)',
                                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                                    transition: 'all 0.3s ease',
                                    ml: 1,
                                    '&:hover': {
                                        background: 'rgba(255, 255, 255, 0.15)',
                                        border: '1px solid rgba(255, 255, 255, 0.25)',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 6px 24px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                                    },
                                }}
                            >
                                Login
                            </Button>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>
        </HideOnScroll>
    );
}
