import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  TextField,
  Button,
  Stack,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  Paper,
  useTheme
} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { Mail, Phone, Send, Copy, Check, ExternalLink, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const theme = useTheme();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage(`Thank you, ${formData.name}! Your message has been prepared for sending.`);
    setToastOpen(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setToastMessage(`Copied ${fieldName} to clipboard!`);
    setToastOpen(true);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor:
          theme.palette.mode === 'dark' ? 'rgba(17, 24, 39, 0.4)' : 'rgba(241, 245, 249, 0.5)',
        borderTop: `1px solid ${theme.palette.divider}`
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
            LET'S CONNECT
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
            Contact & Hire Me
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
            Open to internships and full-time DevOps & Cloud Engineering opportunities. Available immediately for relocation or remote roles.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Left Column: Direct Contact Info & Copy Buttons */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={3}>
              {/* Email Box */}
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      backgroundColor: 'rgba(59, 130, 246, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'primary.main'
                    }}
                  >
                    <Mail size={22} />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                      DIRECT EMAIL
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, wordBreak: 'break-all' }}>
                      {PERSONAL_INFO.email}
                    </Typography>
                  </Box>
                </Box>
                <Tooltip title="Copy Email">
                  <IconButton
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'Email')}
                    aria-label="copy email address"
                    sx={{ border: `1px solid ${theme.palette.divider}` }}
                  >
                    {copiedField === 'Email' ? <Check size={18} color="#10B981" /> : <Copy size={18} />}
                  </IconButton>
                </Tooltip>
              </Paper>

              {/* Phone Box */}
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      backgroundColor: 'rgba(16, 185, 129, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#10B981'
                    }}
                  >
                    <Phone size={22} />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                      PHONE / WHATSAPP
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {PERSONAL_INFO.phone}
                    </Typography>
                  </Box>
                </Box>
                <Tooltip title="Copy Phone Number">
                  <IconButton
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'Phone')}
                    aria-label="copy phone number"
                    sx={{ border: `1px solid ${theme.palette.divider}` }}
                  >
                    {copiedField === 'Phone' ? <Check size={18} color="#10B981" /> : <Copy size={18} />}
                  </IconButton>
                </Tooltip>
              </Paper>

              {/* Social Profiles Grid */}
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: '16px'
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, fontFamily: 'Outfit, sans-serif' }}>
                  Online Profiles & Links
                </Typography>
                <Stack spacing={1.5}>
                  <Button
                    fullWidth
                    component="a"
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    startIcon={<LinkedInIcon style={{ color: '#0A66C2' }} />}
                    endIcon={<ExternalLink size={16} />}
                    sx={{ justifyContent: 'space-between', borderRadius: '10px', py: 1.2 }}
                  >
                    LinkedIn Profile
                  </Button>
                  <Button
                    fullWidth
                    component="a"
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    startIcon={<GitHubIcon />}
                    endIcon={<ExternalLink size={16} />}
                    sx={{ justifyContent: 'space-between', borderRadius: '10px', py: 1.2, color: 'text.primary' }}
                  >
                    GitHub Repositories
                  </Button>
                  <Button
                    fullWidth
                    component="a"
                    href={PERSONAL_INFO.devopsExpedition}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    startIcon={<Globe size={18} color={theme.palette.primary.main} />}
                    endIcon={<ExternalLink size={16} />}
                    sx={{ justifyContent: 'space-between', borderRadius: '10px', py: 1.2 }}
                  >
                    DevOps Expedition Page
                  </Button>
                </Stack>
              </Paper>
            </Stack>
          </Grid>

          {/* Right Column: Contact Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Card
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: '20px'
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'Outfit, sans-serif', mb: 1 }}>
                Send a Direct Message
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                Fill in your contact info below to reach out regarding interviews, opportunities, or technical inquiries.
              </Typography>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      required
                      fullWidth
                      label="Your Name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Sarah Connor"
                      slotProps={{ input: { sx: { borderRadius: '10px' } } }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      required
                      fullWidth
                      type="email"
                      label="Your Email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. sarah@company.com"
                      slotProps={{ input: { sx: { borderRadius: '10px' } } }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      required
                      fullWidth
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. DevOps Engineer Role Inquiry"
                      slotProps={{ input: { sx: { borderRadius: '10px' } } }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      required
                      fullWidth
                      multiline
                      rows={4}
                      label="Message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your message here..."
                      slotProps={{ input: { sx: { borderRadius: '10px' } } }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      size="large"
                      startIcon={<Send size={18} />}
                      sx={{
                        width: { xs: '100%', sm: 'auto' },
                        borderRadius: '10px',
                        py: 1.4,
                        px: 4,
                        fontWeight: 700
                      }}
                    >
                      Send Message
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Card>
          </Grid>
        </Grid>

        {/* Snackbar Toast Notification */}
        <Snackbar
          open={toastOpen}
          autoHideDuration={4000}
          onClose={() => setToastOpen(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={() => setToastOpen(false)} severity="success" sx={{ width: '100%', borderRadius: '10px' }}>
            {toastMessage}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};
