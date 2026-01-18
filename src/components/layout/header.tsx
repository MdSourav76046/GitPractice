'use client';

import Link from 'next/link';
import Image from 'next/image';
import { AppBar, Toolbar, Box, Button, Typography } from '@mui/material';

export default function Header() {
    return (
        <AppBar position="static" sx={{ backgroundColor: 'rgb(188, 190, 197)' }}>
            <Toolbar>
                <Box sx={{ display: 'flex', alignItems: 'center', mr: 'auto' }}>
                    <Link href="/" style={{ textDecoration: 'none' }}>
                        <Image 
                            src="/assets/images/logo.png" 
                            alt="logo" 
                            width={50} 
                            height={50}
                            style={{ cursor: 'pointer' }}
                        />
                    </Link>
                </Box>

                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                        <Button color="inherit">Home</Button>
                    </Link>
                    <Link href="/about" style={{ textDecoration: 'none', color: 'inherit' }}>
                        <Button color="inherit">About</Button>
                    </Link>
                    <Link href="/contact" style={{ textDecoration: 'none', color: 'inherit' }}>
                        <Button color="inherit">Contact</Button>
                    </Link>
                    <Button variant="contained" color="success">
                        Click Me
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
