import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Stack,
  useTheme
} from '@mui/material';
import { Search, Cloud, Box as BoxIcon, GitBranch, Layers, ShieldCheck, Activity, Code, Network, CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState(0);

  const categoriesList = useMemo(() => {
    return ['All Categories', ...SKILL_CATEGORIES.map((c) => c.category)];
  }, []);

  const filteredCategories = useMemo(() => {
    return SKILL_CATEGORIES.map((cat) => {
      // Filter by category tab
      if (selectedTab !== 0 && categoriesList[selectedTab] !== cat.category) {
        return null;
      }

      // Filter skills by search query
      const matchingSkills = cat.skills.filter((skill) =>
        skill.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      if (matchingSkills.length === 0) return null;

      return {
        ...cat,
        skills: matchingSkills
      };
    }).filter(Boolean);
  }, [searchQuery, selectedTab, categoriesList]);

  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName) {
      case 'Cloud Platforms':
        return <Cloud size={20} color={theme.palette.primary.main} />;
      case 'Containers & Orchestration':
        return <BoxIcon size={20} color={theme.palette.secondary.main} />;
      case 'CI/CD & GitOps':
        return <GitBranch size={20} color="#10B981" />;
      case 'IaC & Configuration':
        return <Layers size={20} color="#8B5CF6" />;
      case 'DevSecOps & Security':
        return <ShieldCheck size={20} color="#EF4444" />;
      case 'Monitoring & Observability':
        return <Activity size={20} color="#F59E0B" />;
      case 'Languages, Scripting & OS':
        return <Code size={20} color="#06B6D4" />;
      default:
        return <Network size={20} color={theme.palette.primary.main} />;
    }
  };

  return (
    <Box id="skills" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Typography
            variant="overline"
            sx={{
              fontWeight: 800,
              color: 'primary.main',
              letterSpacing: '0.1em',
              fontSize: '0.85rem'
            }}
          >
            TECHNICAL CAPABILITIES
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
            Skills & Infrastructure Stack
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              maxWidth: 650,
              mx: 'auto',
              mt: 1.5,
              fontSize: '1rem'
            }}
          >
            Hands-on proficiency across cloud providers, container orchestration, IaC tooling, CI/CD automation, and observability platforms.
          </Typography>
        </Box>

        {/* Filter Controls & Search */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Box sx={{ borderBottom: 1, borderColor: 'divider', overflowX: 'auto' }}>
                <Tabs
                  value={selectedTab}
                  onChange={(_, val) => setSelectedTab(val)}
                  variant="scrollable"
                  scrollButtons="auto"
                  sx={{
                    '& .MuiTab-root': {
                      textTransform: 'none',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      minWidth: 'auto',
                      px: 2
                    }
                  }}
                >
                  {categoriesList.map((cat, idx) => (
                    <Tab key={idx} label={cat} />
                  ))}
                </Tabs>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search skills (e.g. Kubernetes, Terraform)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search size={18} />
                      </InputAdornment>
                    ),
                    sx: { borderRadius: '10px' }
                  }
                }}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Skill Category Cards */}
        {filteredCategories.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No skills found matching "{searchQuery}"
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filteredCategories.map((cat, index) =>
              cat ? (
                <Grid size={{ xs: 12, md: 6 }} key={index}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: '16px',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                      '&:hover': {
                        borderColor: theme.palette.primary.main,
                        boxShadow: `0 8px 24px ${theme.palette.primary.main}12`
                      }
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: '10px',
                            backgroundColor:
                              theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(30, 100, 214, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {getCategoryIcon(cat.category)}
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'Outfit, sans-serif', fontSize: '1.1rem' }}>
                          {cat.category}
                        </Typography>
                      </Box>

                      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                        {cat.skills.map((skill, sIdx) => {
                          const isPursuing = skill.level === 'Pursuing';
                          return (
                            <Chip
                              key={sIdx}
                              icon={skill.highlight ? <CheckCircle2 size={14} /> : undefined}
                              label={skill.name}
                              variant={skill.highlight ? 'filled' : 'outlined'}
                              sx={{
                                py: 2.2,
                                px: 1,
                                borderRadius: '10px',
                                fontSize: '0.85rem',
                                fontWeight: skill.highlight ? 700 : 500,
                                backgroundColor: isPursuing
                                  ? 'rgba(245, 158, 11, 0.15)'
                                  : skill.highlight
                                  ? theme.palette.mode === 'dark'
                                    ? 'rgba(59, 130, 246, 0.18)'
                                    : 'rgba(30, 100, 214, 0.1)'
                                  : 'transparent',
                                color: isPursuing
                                  ? '#F59E0B'
                                  : skill.highlight
                                  ? 'primary.main'
                                  : 'text.primary',
                                borderColor: isPursuing
                                  ? 'rgba(245, 158, 11, 0.4)'
                                  : skill.highlight
                                  ? theme.palette.primary.main
                                  : theme.palette.divider,
                                '& .MuiChip-icon': {
                                  color: skill.highlight ? 'primary.main' : 'inherit'
                                }
                              }}
                            />
                          );
                        })}
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ) : null
            )}
          </Grid>
        )}
      </Container>
    </Box>
  );
};
