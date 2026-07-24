import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Stack,
  useTheme
} from '@mui/material';
import { Award, ExternalLink, CheckCircle2, Clock } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const theme = useTheme();

  return (
    <Box id="certifications" sx={{ py: { xs: 8, md: 12 } }}>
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
            VALIDATED CREDENTIALS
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
            Certifications & Training
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              maxWidth: 600,
              mx: 'auto',
              mt: 1.5,
              fontSize: '1rem'
            }}
          >
            Industry certifications verifying hands-on competence in networking, cloud computing, and DevOps engineering.
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ justifyContent: 'center' }}>
          {CERTIFICATIONS.map((cert) => {
            const isPursuing = cert.status === 'Currently Pursuing';
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={cert.id}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: '16px',
                    position: 'relative',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: `0 12px 28px ${cert.badgeColor}20`,
                      borderColor: cert.badgeColor
                    }
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: '12px',
                          backgroundColor: `${cert.badgeColor}18`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Award size={24} color={cert.badgeColor} />
                      </Box>

                      <Chip
                        icon={isPursuing ? <Clock size={12} /> : <CheckCircle2 size={12} />}
                        label={cert.status || 'Verified Certificate'}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          backgroundColor: isPursuing ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                          color: isPursuing ? '#F59E0B' : '#10B981',
                          border: `1px solid ${isPursuing ? 'rgba(245, 158, 11, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
                        }}
                      />
                    </Box>

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 800,
                        fontFamily: 'Outfit, sans-serif',
                        fontSize: '1.15rem',
                        lineHeight: 1.3,
                        mb: 1
                      }}
                    >
                      {cert.title}
                    </Typography>

                    <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontWeight: 600, mb: 2.5 }}>
                      Issued by: <strong>{cert.issuer}</strong>
                    </Typography>

                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', mb: 1 }}>
                      SKILLS COVERED:
                    </Typography>

                    <Stack direction="row" spacing={0.6} sx={{ flexWrap: 'wrap', gap: 0.8, mb: 3 }}>
                      {cert.skillsCovered.map((skill) => (
                        <Chip
                          key={skill}
                          label={skill}
                          size="small"
                          sx={{
                            fontSize: '0.72rem',
                            backgroundColor:
                              theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                            color: 'text.primary'
                          }}
                        />
                      ))}
                    </Stack>
                  </CardContent>

                  <Box sx={{ p: 3, pt: 0 }}>
                    <Button
                      fullWidth
                      variant={isPursuing ? 'outlined' : 'contained'}
                      color="primary"
                      endIcon={<ExternalLink size={16} />}
                      component="a"
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        borderRadius: '10px',
                        py: 1,
                        fontWeight: 700,
                        backgroundColor: isPursuing ? 'transparent' : cert.badgeColor,
                        '&:hover': {
                          backgroundColor: isPursuing ? undefined : cert.badgeColor
                        }
                      }}
                    >
                      {isPursuing ? 'View Goal Roadmap' : 'Verify Certificate'}
                    </Button>
                  </Box>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};
