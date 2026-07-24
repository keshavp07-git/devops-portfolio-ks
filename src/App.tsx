import React from 'react';
import { Box } from '@mui/material';
import { CustomThemeProvider } from './theme/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Architecture } from './components/Architecture';
import { ResumeTimeline } from './components/ResumeTimeline';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <CustomThemeProvider>
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Sections */}
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Architecture />
          <ResumeTimeline />
          <Certifications />
          <Contact />
        </Box>

        {/* Footer */}
        <Footer />
      </Box>
    </CustomThemeProvider>
  );
};

export default App;
