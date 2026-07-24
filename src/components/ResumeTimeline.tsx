import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Stack,
  Chip,
  Paper,
  useTheme
} from '@mui/material';
import { Download, GraduationCap, Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EDUCATION, PROJECTS, PERSONAL_INFO } from '../data/portfolioData';

export const ResumeTimeline: React.FC = () => {
  const theme = useTheme();

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <Box
      id="resume"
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
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
            mb: 6,
            gap: 2
          }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{
                fontWeight: 800,
                color: 'primary.main',
                letterSpacing: '0.1em',
                fontSize: '0.85rem'
              }}
            >
              EXPERIENCE & EDUCATION TIMELINE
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
              Resume Overview
            </Typography>
          </Box>

          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<Download size={18} />}
            onClick={handleDownloadPDF}
            sx={{
              borderRadius: '12px',
              py: 1.4,
              px: 3,
              fontWeight: 700,
              boxShadow: `0 8px 20px ${theme.palette.primary.main}30`
            }}
          >
            Print / Save PDF Resume
          </Button>
        </Box>

        <Grid container spacing={4}>
          {/* Projects & Hands-On Experience */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                fontFamily: 'Outfit, sans-serif',
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 1.5
              }}
            >
              <Briefcase size={22} color={theme.palette.primary.main} />
              Key DevOps Projects Timeline
            </Typography>

            <Stack spacing={3}>
              {PROJECTS.map((project) => (
                <Paper
                  key={project.id}
                  elevation={0}
                  sx={{
                    p: 3,
                    backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: '16px',
                    position: 'relative',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      top: 24,
                      bottom: 24,
                      width: 4,
                      borderRadius: '0 4px 4px 0',
                      backgroundColor: theme.palette.primary.main
                    }
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', mb: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
                      {project.title}
                    </Typography>
                    <Chip
                      icon={<Calendar size={12} />}
                      label={project.date}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: '0.75rem', fontWeight: 600 }}
                    />
                  </Box>

                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.6 }}>
                    {project.summary}
                  </Typography>

                  <Stack spacing={0.8}>
                    {project.highlights.slice(0, 2).map((point, pIdx) => (
                      <Box key={pIdx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                        <CheckCircle2 size={16} color={theme.palette.primary.main} style={{ marginTop: 2, flexShrink: 0 }} />
                        <Typography variant="caption" sx={{ fontSize: '0.85rem', color: 'text.primary', lineHeight: 1.5 }}>
                          {point}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Grid>

          {/* Education & Academic Background */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                fontFamily: 'Outfit, sans-serif',
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 1.5
              }}
            >
              <GraduationCap size={22} color={theme.palette.secondary.main} />
              Education & Academic Background
            </Typography>

            <Stack spacing={3}>
              {EDUCATION.map((edu, idx) => (
                <Paper
                  key={idx}
                  elevation={0}
                  sx={{
                    p: 3,
                    backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: '16px'
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem', mb: 0.5 }}>
                    {edu.degree}
                  </Typography>
                  <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 600, mb: 1 }}>
                    {edu.institution} • {edu.location}
                  </Typography>
                  <Chip
                    icon={<Calendar size={12} />}
                    label={edu.period}
                    size="small"
                    sx={{ mb: 2, fontSize: '0.75rem' }}
                  />

                  <Stack spacing={1}>
                    {edu.details.map((detail, dIdx) => (
                      <Typography key={dIdx} variant="caption" sx={{ display: 'block', color: 'text.secondary', lineHeight: 1.5 }}>
                        • {detail}
                      </Typography>
                    ))}
                  </Stack>
                </Paper>
              ))}

              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  backgroundColor:
                    theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.08)' : 'rgba(30, 100, 214, 0.05)',
                  border: `1px dashed ${theme.palette.primary.main}`,
                  borderRadius: '16px'
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: 'primary.main' }}>
                  Recruiter Contact Quick Reference
                </Typography>
                <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mb: 1 }}>
                  • Email: <strong>{PERSONAL_INFO.email}</strong>
                </Typography>
                <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mb: 1 }}>
                  • Phone: <strong>{PERSONAL_INFO.phone}</strong>
                </Typography>
                <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>
                  • Status: <strong>{PERSONAL_INFO.availability}</strong>
                </Typography>
              </Paper>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
