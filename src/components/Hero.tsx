import React from 'react';
import { Box, Container, Typography, Button, Stack, Chip, Grid, Card, CardContent, Paper, useTheme } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  CheckCircle2,
  Cpu,
  Layers,
  Activity,
  Zap
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const theme = useTheme();

  return (
    <Box
      id="hero"
      sx={{
        pt: { xs: 4, sm: 8, md: 10 },
        pb: { xs: 6, sm: 10, md: 12 },
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Glow Blobs */}
      <Box
        className="glow-effect"
        sx={{
          top: -100,
          right: -100,
          width: 500,
          height: 500,
          background: `radial-gradient(circle, ${theme.palette.primary.main} 0%, transparent 70%)`
        }}
      />
      <Box
        className="glow-effect"
        sx={{
          bottom: -150,
          left: -100,
          width: 450,
          height: 450,
          background: `radial-gradient(circle, ${theme.palette.secondary.main} 0%, transparent 70%)`
        }}
      />

      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ alignItems: 'center' }}>
          {/* Main Hero Copy */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box>
              {/* Availability & Location Badges */}
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1, mb: 2.5 }}>
                <Chip
                  icon={<CheckCircle2 size={14} color="#10B981" />}
                  label={PERSONAL_INFO.availability}
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(16, 185, 129, 0.12)',
                    color: '#10B981',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    border: '1px solid rgba(16, 185, 129, 0.3)'
                  }}
                />
                <Chip
                  icon={<MapPin size={14} />}
                  label={PERSONAL_INFO.location}
                  size="small"
                  variant="outlined"
                  sx={{
                    fontWeight: 600,
                    fontSize: '0.78rem'
                  }}
                />
              </Stack>

              {/* Title & Tagline */}
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.2rem', sm: '3.2rem', md: '3.8rem' },
                  fontWeight: 800,
                  fontFamily: 'Outfit, sans-serif',
                  lineHeight: 1.1,
                  mb: 2,
                  background:
                    theme.palette.mode === 'dark'
                      ? 'linear-gradient(135deg, #FFFFFF 30%, #94A3B8 100%)'
                      : 'linear-gradient(135deg, #0F172A 30%, #334155 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                {PERSONAL_INFO.name}
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '1.25rem', sm: '1.6rem', md: '1.8rem' },
                  fontWeight: 700,
                  color: 'primary.main',
                  mb: 2.5,
                  letterSpacing: '-0.01em'
                }}
              >
                {PERSONAL_INFO.title}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '0.98rem', sm: '1.1rem' },
                  color: 'text.secondary',
                  lineHeight: 1.6,
                  maxWidth: 620,
                  mb: 4
                }}
              >
                Engineered production-style microservices on <strong>AWS EKS</strong> with <strong>GitOps (ArgoCD)</strong>, <strong>IaC (Terraform)</strong>, and automated <strong>DevSecOps</strong> security gates. Reduced deployment times by 75% and latency by 30%.
              </Typography>

              {/* Action Buttons */}
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  endIcon={<ArrowRight size={18} />}
                  onClick={() => {
                    const el = document.getElementById('projects');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  sx={{
                    py: 1.4,
                    px: 3,
                    fontSize: '1rem',
                    fontWeight: 700,
                    boxShadow: `0 8px 20px ${theme.palette.primary.main}40`
                  }}
                >
                  Explore Projects
                </Button>

                <Button
                  variant="outlined"
                  color="primary"
                  size="large"
                  startIcon={<Download size={18} />}
                  onClick={() => {
                    const el = document.getElementById('resume');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  sx={{
                    py: 1.4,
                    px: 3,
                    fontSize: '1rem',
                    fontWeight: 600,
                    borderWidth: 2,
                    '&:hover': { borderWidth: 2 }
                  }}
                >
                  Download Resume
                </Button>
              </Stack>

              {/* Social Link Badges */}
              <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, mr: 1 }}>
                  CONNECT:
                </Typography>
                <Button
                  component="a"
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  variant="outlined"
                  startIcon={<GitHubIcon fontSize="small" />}
                  sx={{ borderRadius: '8px', color: 'text.primary', borderColor: theme.palette.divider }}
                >
                  GitHub
                </Button>
                <Button
                  component="a"
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  variant="outlined"
                  startIcon={<LinkedInIcon fontSize="small" />}
                  sx={{ borderRadius: '8px', color: '#0A66C2', borderColor: 'rgba(10, 102, 194, 0.3)' }}
                >
                  LinkedIn
                </Button>
                <Button
                  component="a"
                  href={`mailto:${PERSONAL_INFO.email}`}
                  size="small"
                  variant="outlined"
                  startIcon={<Mail size={16} />}
                  sx={{ borderRadius: '8px', color: 'text.primary', borderColor: theme.palette.divider }}
                >
                  Email
                </Button>
              </Stack>
            </Box>
          </Grid>

          {/* Quick Metrics & Feature Grid */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Grid container spacing={2}>
              {PERSONAL_INFO.metrics.map((metric, index) => (
                <Grid size={{ xs: 6 }} key={index}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      backgroundColor:
                        theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(8px)',
                      border: `1px solid ${
                        theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
                      }`,
                      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: `0 12px 24px ${theme.palette.primary.main}15`,
                        borderColor: theme.palette.primary.main
                      }
                    }}
                  >
                    <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                        <Typography
                          variant="h3"
                          sx={{
                            fontWeight: 800,
                            fontFamily: 'Outfit, sans-serif',
                            color: 'primary.main',
                            fontSize: { xs: '1.8rem', sm: '2.2rem' }
                          }}
                        >
                          {metric.value}
                        </Typography>
                        {index === 0 && <Zap size={22} color={theme.palette.primary.main} />}
                        {index === 1 && <Cpu size={22} color={theme.palette.secondary.main} />}
                        {index === 2 && <Layers size={22} color="#10B981" />}
                        {index === 3 && <Activity size={22} color="#F59E0B" />}
                      </Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5, fontSize: '0.88rem' }}>
                        {metric.label}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.3 }}>
                        {metric.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Quick Tech Badge Box */}
            <Paper
              elevation={0}
              sx={{
                mt: 2,
                p: 2,
                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(17, 24, 39, 0.7)' : 'rgba(241, 245, 249, 0.9)',
                border: `1px dashed ${theme.palette.divider}`,
                borderRadius: '12px'
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', letterSpacing: '0.05em' }}>
                CORE TOOLKIT:
              </Typography>
              <Stack direction="row" spacing={0.8} sx={{ flexWrap: 'wrap', gap: 0.8, mt: 1 }}>
                {['AWS EKS', 'Kubernetes', 'Terraform', 'ArgoCD', 'Prometheus', 'Grafana', 'Jenkins', 'Docker'].map(
                  (tool) => (
                    <Chip
                      key={tool}
                      label={tool}
                      size="small"
                      sx={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        backgroundColor: theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(30, 100, 214, 0.1)',
                        color: 'primary.main'
                      }}
                    />
                  )
                )}
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
