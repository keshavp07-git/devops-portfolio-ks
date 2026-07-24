import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme
} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import { ArrowRight, X, CheckCircle2, Zap } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';

export const Projects: React.FC = () => {
  const theme = useTheme();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpenDetail = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
  };

  return (
    <Box
      id="projects"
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
            HANDS-ON PRODUCTION PROJECTS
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
            Featured DevOps & Cloud Projects
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              maxWidth: 680,
              mx: 'auto',
              mt: 1.5,
              fontSize: '1rem'
            }}
          >
            Production-grade microservices, infrastructure modules, and CI/CD pipelines deployed on AWS and Kubernetes with GitOps & DevSecOps tooling.
          </Typography>
        </Box>

        {/* Responsive Grid: 1 col on Mobile (xs=12), 2 col on Tablet (sm=6/md=6), 3 col on Desktop (lg=4) */}
        <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>
          {PROJECTS.map((project) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={project.id}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: '16px',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: `0 16px 32px ${theme.palette.primary.main}15`,
                    borderColor: theme.palette.primary.main
                  }
                }}
              >
                <CardContent sx={{ p: 3, flexGrow: 1 }}>
                  {/* Date & Category */}
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                      {project.date}
                    </Typography>
                    <Chip
                      label="Production-Style"
                      size="small"
                      sx={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        backgroundColor:
                          theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.12)' : 'rgba(30, 100, 214, 0.08)',
                        color: 'primary.main'
                      }}
                    />
                  </Box>

                  {/* Title */}
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      fontFamily: 'Outfit, sans-serif',
                      fontSize: '1.25rem',
                      lineHeight: 1.3,
                      mb: 1.5
                    }}
                  >
                    {project.title}
                  </Typography>

                  {/* Impact Metric Chips */}
                  <Stack spacing={0.8} sx={{ mb: 2.5 }}>
                    {project.impactMetrics.map((metric, mIdx) => (
                      <Box
                        key={mIdx}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          p: 0.8,
                          borderRadius: '8px',
                          backgroundColor:
                            theme.palette.mode === 'dark' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.06)',
                          border: '1px solid rgba(16, 185, 129, 0.2)'
                        }}
                      >
                        <Zap size={14} color="#10B981" />
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#10B981' }}>
                          {metric}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>

                  {/* Summary */}
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2.5 }}>
                    {project.summary}
                  </Typography>

                  {/* Tech Stack Chips */}
                  <Stack direction="row" spacing={0.6} sx={{ flexWrap: 'wrap', gap: 0.6 }}>
                    {project.techStack.slice(0, 6).map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        sx={{
                          fontSize: '0.72rem',
                          height: 22,
                          backgroundColor:
                            theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                          color: 'text.secondary'
                        }}
                      />
                    ))}
                    {project.techStack.length > 6 && (
                      <Chip
                        label={`+${project.techStack.length - 6} more`}
                        size="small"
                        sx={{ fontSize: '0.72rem', height: 22 }}
                      />
                    )}
                  </Stack>
                </CardContent>

                <CardActions sx={{ px: 3, pb: 3, pt: 0, justifyContent: 'space-between' }}>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<GitHubIcon fontSize="small" />}
                    component="a"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ borderRadius: '8px', fontWeight: 600 }}
                  >
                    GitHub
                  </Button>

                  <Button
                    size="small"
                    variant="contained"
                    color="primary"
                    endIcon={<ArrowRight size={16} />}
                    onClick={() => handleOpenDetail(project)}
                    sx={{ borderRadius: '8px', fontWeight: 600 }}
                  >
                    Architecture
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Interactive Architecture Breakdown Dialog */}
        <Dialog
          open={Boolean(selectedProject)}
          onClose={handleCloseDetail}
          maxWidth="md"
          fullWidth
          slotProps={{
            paper: {
              sx: {
                borderRadius: '20px',
                backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                backgroundImage: 'none',
                p: { xs: 1, sm: 2 }
              }
            }
          }}
        >
          {selectedProject && (
            <>
              <DialogTitle
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  pb: 1
                }}
              >
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'Outfit, sans-serif' }}>
                    {selectedProject.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {selectedProject.date} • Detailed Technical Highlights
                  </Typography>
                </Box>
                <IconButton onClick={handleCloseDetail} size="small" aria-label="close project modal">
                  <X size={20} />
                </IconButton>
              </DialogTitle>

              <DialogContent dividers>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: 'primary.main' }}>
                    Impact & Key Achievements
                  </Typography>
                  <List disablePadding>
                    {selectedProject.highlights.map((highlight, hIdx) => (
                      <ListItem key={hIdx} disableGutters sx={{ py: 0.8 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <CheckCircle2 size={18} color={theme.palette.primary.main} />
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography sx={{ fontSize: '0.92rem', lineHeight: 1.5 }}>
                              {highlight}
                            </Typography>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
                    Complete Technology Stack
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                    {selectedProject.techStack.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        sx={{
                          fontWeight: 600,
                          backgroundColor:
                            theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(30, 100, 214, 0.1)',
                          color: 'primary.main'
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              </DialogContent>

              <DialogActions sx={{ p: 2, justifyContent: 'space-between' }}>
                <Button
                  component="a"
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<GitHubIcon fontSize="small" />}
                  variant="outlined"
                  sx={{ borderRadius: '10px' }}
                >
                  View Repository on GitHub
                </Button>

                <Button
                  variant="contained"
                  onClick={() => {
                    handleCloseDetail();
                    const el = document.getElementById('architecture');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  sx={{ borderRadius: '10px' }}
                >
                  Open Architecture Diagram
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
};
