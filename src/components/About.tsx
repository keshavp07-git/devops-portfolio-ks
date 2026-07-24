import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Stack, useTheme, Divider } from '@mui/material';
import { Server, ShieldCheck, Terminal, Activity, GraduationCap, MapPin, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const theme = useTheme();

  const pillars = [
    {
      icon: <Server size={24} color={theme.palette.primary.main} />,
      title: 'Cloud & Orchestration',
      description: 'Production EKS & GCP clusters, Helm charts, ingress routing, HPA/VPA autoscaling, persistent volumes.'
    },
    {
      icon: <Terminal size={24} color={theme.palette.secondary.main} />,
      title: 'GitOps & CI/CD Pipelines',
      description: 'Declarative ArgoCD state sync, parallelized Jenkins & GitHub Actions pipelines, Docker layer caching.'
    },
    {
      icon: <ShieldCheck size={24} color="#10B981" />,
      title: 'IaC & DevSecOps Gates',
      description: 'Reusable Terraform modules with S3/DynamoDB remote state locking, SonarQube quality gates, and Trivy CVE scanning.'
    },
    {
      icon: <Activity size={24} color="#F59E0B" />,
      title: 'Observability & Metrics',
      description: '20+ metrics tracked with Prometheus, custom Grafana dashboards, Loki log streaming, and ELK stack aggregation.'
    }
  ];

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor:
          theme.palette.mode === 'dark' ? 'rgba(17, 24, 39, 0.4)' : 'rgba(241, 245, 249, 0.5)',
        borderTop: `1px solid ${theme.palette.divider}`,
        borderBottom: `1px solid ${theme.palette.divider}`
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="overline"
            sx={{
              fontWeight: 800,
              color: 'primary.main',
              letterSpacing: '0.1em',
              fontSize: '0.85rem'
            }}
          >
            WHO I AM & WHAT I DO
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', sm: '2.5rem' },
              fontWeight: 800,
              fontFamily: 'Outfit, sans-serif',
              mt: 0.5
            }}
          >
            About Kanishk Sandilya
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              maxWidth: 700,
              mx: 'auto',
              mt: 1.5,
              fontSize: '1.05rem',
              lineHeight: 1.6
            }}
          >
            An Aspiring DevOps & Cloud Engineer passionate about constructing self-healing cloud infrastructure, zero-downtime release pipelines, and robust DevSecOps practices.
          </Typography>
        </Box>

        <Grid container spacing={4} sx={{ alignItems: 'stretch' }}>
          {/* Left Column: Summary Card */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Card
              elevation={0}
              sx={{
                height: '100%',
                p: { xs: 2.5, sm: 3.5 },
                backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, fontFamily: 'Outfit, sans-serif' }}>
                  Professional Summary
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 3 }}>
                  {PERSONAL_INFO.summary}
                </Typography>

                <Divider sx={{ my: 2.5 }} />

                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <GraduationCap size={20} color={theme.palette.primary.main} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Education
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        Bachelor of Computer Applications (BCA) - Amity University
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Award size={20} color={theme.palette.secondary.main} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Pursuing Certification
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        AWS Certified Solutions Architect – Associate (SAA-C03)
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <MapPin size={20} color="#10B981" />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Location & Mobility
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        Based in Lucknow, UP, India • Open to Relocation & Remote Roles
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Box>
            </Card>
          </Grid>

          {/* Right Column: 4 Technical Pillars */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Grid container spacing={2} sx={{ height: '100%' }}>
              {pillars.map((pillar, idx) => (
                <Grid size={{ xs: 12, sm: 6 }} key={idx}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: '16px',
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: `0 8px 20px ${theme.palette.primary.main}12`,
                        borderColor: theme.palette.primary.main
                      }
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: '12px',
                          backgroundColor:
                            theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.12)' : 'rgba(30, 100, 214, 0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 2
                        }}
                      >
                        {pillar.icon}
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: '1.05rem' }}>
                        {pillar.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                        {pillar.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
