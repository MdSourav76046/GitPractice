'use client';

import * as React from 'react';
import createCache from '@emotion/cache';
import { useServerInsertedHTML } from 'next/navigation';
import { CacheProvider } from '@emotion/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme();

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
    const [cache] = React.useState(() => {
        const c = createCache({ key: 'mui', prepend: false });
        c.compat = true;
        return c;
    });

    useServerInsertedHTML(() => {
        const inserted = cache.inserted || {};
        const entries = Object.entries(inserted);
        if (entries.length === 0) return null;
        const names = entries.map(([name]) => name).join(' ');
        const styles = entries.map(([, value]) => (typeof value === 'string' ? value : '')).join('\n');
        for (const key of Object.keys(inserted)) delete inserted[key];
        return (
            <style
                key={cache.key}
                data-emotion={`${cache.key} ${names}`}
                dangerouslySetInnerHTML={{ __html: styles }}
            />
        );
    });

    return (
        <CacheProvider value={cache}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </CacheProvider>
    );
}
