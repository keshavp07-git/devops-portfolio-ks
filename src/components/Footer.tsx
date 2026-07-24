import React from 'react';
import { Box, Container, Typography, IconButton, Stack, useTheme, Divider } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { ArrowUp, Mail, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const theme = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        backgroundColor: theme.palette.mode === 'dark' ? '#0B0F19' : '#FAFAFC',
        borderTop: `1px solid ${theme.palette.divider}`
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 3,
            mb: 4
          }}
        >
          {/* Brand */}
          <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: { xs: 'center', sm: 'flex-start' } }}>
              <ShieldCheck size={20} color={theme.palette.primary.main} />
              <Typography variant="h6" sx={{ fontWeight: 800, fontFamily: 'Outfit, sans-serif' }}>
                Kanishk Sandilya
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Aspiring DevOps & Cloud Engineer • Lucknow, UP, India
            </Typography>
          </Box>

          {/* Social Icons */}
          <Stack direction="row" spacing={1}>
            <IconButton
              component="a"
              href={PERSONAL_INFO.github}
              target="_blank"
              aria-label="GitHub Repository"
              sx={{ border: `1px solid ${theme.palette.divider}` }}
            >
              <GitHubIcon fontSize="small" />
            </IconButton>
            <IconButton
              component="a"
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              aria-label="LinkedIn Profile"
              sx={{ border: `1px solid ${theme.palette.divider}` }}
            >
              <LinkedInIcon fontSize="small" style={{ color: '#0A66C2' }} />
            </IconButton>
            <IconButton
              component="a"
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send Email"
              sx={{ border: `1px solid ${theme.palette.divider}` }}
            >
              <Mail size={18} />
            </IconButton>
            <IconButton
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              sx={{
                border: `1px solid ${theme.palette.primary.main}`,
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                color: 'primary.main'
              }}
            >
              <ArrowUp size={18} />
            </IconButton>
          </Stack>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1
          }}
        >
          <Typography variant="caption" sx={{ color: 'text.secondary', textAlign: { xs: 'center', sm: 'left' } }}>
            © {new Date().getFullYear()} Kanishk Sandilya. All rights reserved. WCAG AA Accessible & Responsive.
          </Typography>

          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
            Engineered with React, TypeScript & Material UI
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
