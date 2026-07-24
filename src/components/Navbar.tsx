import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useTheme,
  Tooltip
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Sun, Moon, Terminal, Download, ShieldCheck } from 'lucide-react';
import { useThemeContext } from '../theme/ThemeContext';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Resume', href: '#resume' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' }
];

export const Navbar: React.FC = () => {
  const { mode, toggleTheme } = useThemeContext();
  const muiTheme = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const yOffset = -70;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={scrolled ? 4 : 0}
      sx={{
        transition: 'all 0.3s ease',
        backgroundColor: scrolled
          ? mode === 'dark'
            ? 'rgba(17, 24, 39, 0.88)'
            : 'rgba(255, 255, 255, 0.88)'
          : mode === 'dark'
          ? 'rgba(11, 15, 25, 0.6)'
          : 'rgba(250, 250, 252, 0.6)',
        backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${scrolled ? muiTheme.palette.divider : 'transparent'}`
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1 }}>
          {/* Logo / Name */}
          <Box
            component="a"
            href="#"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              textDecoration: 'none',
              color: 'inherit'
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '10px',
                background: `linear-gradient(135deg, ${muiTheme.palette.primary.main}, ${muiTheme.palette.secondary.main})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                boxShadow: `0 4px 12px ${muiTheme.palette.primary.main}40`
              }}
            >
              <Terminal size={20} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '1rem', sm: '1.15rem' },
                  letterSpacing: '-0.02em',
                  fontFamily: 'Outfit, sans-serif',
                  lineHeight: 1.1
                }}
              >
                Kanishk Sandilya
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 600,
                  fontSize: '0.7rem',
                  display: { xs: 'none', sm: 'block' }
                }}
              >
                DevOps & Cloud Engineer
              </Typography>
            </Box>
          </Box>

          {/* Desktop Nav Items */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <Button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  sx={{
                    px: 1.8,
                    py: 0.8,
                    color: isActive ? 'primary.main' : 'text.primary',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.9rem',
                    borderRadius: '8px',
                    position: 'relative',
                    '&:hover': {
                      backgroundColor: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'
                    },
                    '&::after': isActive
                      ? {
                          content: '""',
                          position: 'absolute',
                          bottom: '4px',
                          left: '20%',
                          right: '20%',
                          height: '3px',
                          borderRadius: '2px',
                          backgroundColor: muiTheme.palette.primary.main
                        }
                      : {}
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>

          {/* Right Action Icons & Theme Toggle */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Tooltip title={`Switch to ${mode === 'dark' ? 'Light' : 'Dark'} Mode`}>
              <IconButton
                onClick={toggleTheme}
                color="inherit"
                aria-label="Toggle light/dark mode theme"
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '10px',
                  border: `1px solid ${muiTheme.palette.divider}`,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'
                  }
                }}
              >
                {mode === 'dark' ? <Sun size={20} color="#FBBF24" /> : <Moon size={20} color="#3B82F6" />}
              </IconButton>
            </Tooltip>

            {/* Quick Resume Download Button */}
            <Button
              variant="contained"
              color="primary"
              size="small"
              startIcon={<Download size={16} />}
              onClick={() => handleNavClick('#resume')}
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                borderRadius: '10px',
                px: 2,
                py: 0.8,
                fontWeight: 600,
                fontSize: '0.85rem'
              }}
            >
              Resume
            </Button>

            {/* Mobile Hamburger Toggle */}
            <IconButton
              color="inherit"
              aria-label="open menu drawer"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' }, ml: 0.5 }}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              backgroundColor: mode === 'dark' ? '#111827' : '#FFFFFF',
              backgroundImage: 'none',
              px: 2,
              py: 3
            }
          }
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, pb: 2, borderBottom: `1px solid ${muiTheme.palette.divider}` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ShieldCheck size={24} color={muiTheme.palette.primary.main} />
            <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'Outfit, sans-serif' }}>
              Navigation
            </Typography>
          </Box>
          <IconButton onClick={handleDrawerToggle} size="small" aria-label="close menu drawer">
            <CloseIcon />
          </IconButton>
        </Box>

        <List>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <ListItem key={item.label} disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  onClick={() => handleNavClick(item.href)}
                  selected={isActive}
                  sx={{
                    borderRadius: '10px',
                    '&.Mui-selected': {
                      backgroundColor: mode === 'dark' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(30, 100, 214, 0.1)',
                      color: 'primary.main'
                    }
                  }}
                >
                  <ListItemText
                    primary={
                      <Typography sx={{ fontSize: '1rem', fontWeight: isActive ? 700 : 500 }}>
                        {item.label}
                      </Typography>
                    }
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Box sx={{ mt: 'auto', pt: 2, borderTop: `1px solid ${muiTheme.palette.divider}` }}>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            startIcon={<Download size={18} />}
            onClick={() => handleNavClick('#resume')}
            sx={{ borderRadius: '10px', py: 1.2 }}
          >
            Download Resume
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
};
