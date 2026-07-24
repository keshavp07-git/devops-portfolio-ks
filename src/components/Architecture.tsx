import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Tabs,
  Tab,
  Grid,
  Card,
  Chip,
  Stack,
  useTheme
} from '@mui/material';
import { Info } from 'lucide-react';
import { ARCHITECTURE_DIAGRAMS } from '../data/portfolioData';
import type { ArchitectureNode } from '../types';

export const Architecture: React.FC = () => {
  const theme = useTheme();
  const [selectedDiagramIndex, setSelectedDiagramIndex] = useState(0);
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode | null>(null);

  const currentDiagram = ARCHITECTURE_DIAGRAMS[selectedDiagramIndex];

  const getNodeColor = (type: ArchitectureNode['type']) => {
    switch (type) {
      case 'service':
        return theme.palette.primary.main;
      case 'pipeline':
        return '#8B5CF6';
      case 'tool':
        return theme.palette.secondary.main;
      case 'cloud':
        return '#10B981';
      case 'gateway':
        return '#F59E0B';
      case 'database':
        return '#EC4899';
      default:
        return theme.palette.primary.main;
    }
  };

  return (
    <Box id="architecture" sx={{ py: { xs: 8, md: 12 } }}>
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
            SYSTEM DESIGN & TOPOLOGY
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
            Interactive Architecture Visualizer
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
            Interactive diagram breakdown of Kubernetes microservice topologies, GitOps delivery flows, DevSecOps gates, and IaC Terraform provisioning.
          </Typography>
        </Box>

        {/* Diagram Switcher Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
          <Tabs
            value={selectedDiagramIndex}
            onChange={(_, val) => {
              setSelectedDiagramIndex(val);
              setSelectedNode(null);
            }}
            variant="scrollable"
            scrollButtons="auto"
            centered={{ xs: false, md: true } as any}
            sx={{
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 700,
                fontSize: { xs: '0.85rem', sm: '0.95rem' },
                py: 1.5
              }
            }}
          >
            {ARCHITECTURE_DIAGRAMS.map((diag) => (
              <Tab key={diag.id} label={diag.title} />
            ))}
          </Tabs>
        </Box>

        {/* Subtitle / Description */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            mb: 3,
            backgroundColor:
              theme.palette.mode === 'dark' ? 'rgba(17, 24, 39, 0.8)' : 'rgba(241, 245, 249, 0.8)',
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 2
          }}
        >
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: 'Outfit, sans-serif' }}>
              {currentDiagram.title}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
              {currentDiagram.subtitle}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 0.8 }}>
            <Chip label="Service" size="small" sx={{ bgcolor: 'rgba(59, 130, 246, 0.15)', color: theme.palette.primary.main, fontWeight: 600 }} />
            <Chip label="Pipeline Gate" size="small" sx={{ bgcolor: 'rgba(139, 92, 246, 0.15)', color: '#8B5CF6', fontWeight: 600 }} />
            <Chip label="Tool / Proxy" size="small" sx={{ bgcolor: 'rgba(56, 189, 248, 0.15)', color: theme.palette.secondary.main, fontWeight: 600 }} />
            <Chip label="Cloud Infra" size="small" sx={{ bgcolor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', fontWeight: 600 }} />
          </Stack>
        </Paper>

        {/* SVG Visualizer Canvas Box - Responsive & Scrollable */}
        <Paper
          elevation={0}
          sx={{
            width: '100%',
            overflowX: 'auto',
            backgroundColor: theme.palette.mode === 'dark' ? '#0B0F19' : '#F8FAFC',
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: '16px',
            p: { xs: 2, sm: 3 },
            position: 'relative'
          }}
        >
          <Box sx={{ minWidth: 800, minHeight: 480, position: 'relative' }}>
            <svg width="860" height="520" style={{ overflow: 'visible', width: '100%', height: '100%' }}>
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="6"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 0 L 10 5 L 0 10 z"
                    fill={theme.palette.mode === 'dark' ? '#64748B' : '#94A3B8'}
                  />
                </marker>
              </defs>

              {/* Render Connections */}
              {currentDiagram.connections.map((conn, idx) => {
                const fromNode = currentDiagram.nodes.find((n) => n.id === conn.from);
                const toNode = currentDiagram.nodes.find((n) => n.id === conn.to);
                if (!fromNode || !toNode) return null;

                const startX = fromNode.x + 75;
                const startY = fromNode.y + 30;
                const endX = toNode.x + 75;
                const endY = toNode.y + 30;

                const midX = (startX + endX) / 2;
                const midY = (startY + endY) / 2;

                return (
                  <g key={idx}>
                    <line
                      x1={startX}
                      y1={startY}
                      x2={endX}
                      y2={endY}
                      stroke={
                        selectedNode && (selectedNode.id === conn.from || selectedNode.id === conn.to)
                          ? theme.palette.primary.main
                          : theme.palette.mode === 'dark'
                          ? '#334155'
                          : '#CBD5E1'
                      }
                      strokeWidth={selectedNode && (selectedNode.id === conn.from || selectedNode.id === conn.to) ? 3 : 2}
                      strokeDasharray={conn.label?.includes('Sync') || conn.label?.includes('Web') ? '5 5' : undefined}
                      markerEnd="url(#arrow)"
                    />
                    {conn.label && (
                      <text
                        x={midX}
                        y={midY - 6}
                        fill={theme.palette.mode === 'dark' ? '#94A3B8' : '#64748B'}
                        fontSize="10"
                        fontWeight="600"
                        textAnchor="middle"
                      >
                        {conn.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Render Nodes */}
              {currentDiagram.nodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                const color = getNodeColor(node.type);

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setSelectedNode(node)}
                    style={{ cursor: 'pointer' }}
                    className="node-glow"
                  >
                    <rect
                      width="150"
                      height="60"
                      rx="12"
                      ry="12"
                      fill={theme.palette.mode === 'dark' ? '#1E293B' : '#FFFFFF'}
                      stroke={isSelected ? color : theme.palette.mode === 'dark' ? '#334155' : '#E2E8F0'}
                      strokeWidth={isSelected ? 3 : 1.5}
                      filter={isSelected ? `drop-shadow(0 0 10px ${color}80)` : 'none'}
                    />
                    <rect width="6" height="60" rx="3" ry="3" fill={color} />
                    <text
                      x="16"
                      y="26"
                      fill={theme.palette.mode === 'dark' ? '#F8FAFC' : '#0F172A'}
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="Inter, sans-serif"
                    >
                      {node.label.length > 18 ? node.label.substring(0, 16) + '..' : node.label}
                    </text>
                    <text
                      x="16"
                      y="44"
                      fill={theme.palette.mode === 'dark' ? '#94A3B8' : '#64748B'}
                      fontSize="10"
                      fontWeight="500"
                      fontFamily="Fira Code, monospace"
                    >
                      {node.tech}
                    </text>
                  </g>
                );
              })}
            </svg>
          </Box>
        </Paper>

        {/* Node Detail Card when clicked */}
        <Box sx={{ mt: 3 }}>
          {selectedNode ? (
            <Card
              elevation={0}
              sx={{
                p: 2.5,
                backgroundColor: theme.palette.mode === 'dark' ? '#111827' : '#FFFFFF',
                border: `2px solid ${getNodeColor(selectedNode.type)}`,
                borderRadius: '14px'
              }}
            >
              <Grid container spacing={2} sx={{ alignItems: 'center' }}>
                <Grid size={{ xs: 12, sm: 8 }}>
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1 }}>
                    <Info size={20} color={getNodeColor(selectedNode.type)} />
                    <Typography variant="h6" sx={{ fontWeight: 800, fontFamily: 'Outfit, sans-serif' }}>
                      {selectedNode.label}
                    </Typography>
                    <Chip
                      label={selectedNode.tech}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        backgroundColor: `${getNodeColor(selectedNode.type)}20`,
                        color: getNodeColor(selectedNode.type)
                      }}
                    />
                  </Stack>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                    {selectedNode.description}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }} sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                    Type: <strong>{selectedNode.type.toUpperCase()}</strong>
                  </Typography>
                </Grid>
              </Grid>
            </Card>
          ) : (
            <Box
              sx={{
                p: 2,
                textAlign: 'center',
                backgroundColor:
                  theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                borderRadius: '12px',
                border: `1px dashed ${theme.palette.divider}`
              }}
            >
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                💡 Click any node in the diagram to inspect its exact technical role and configuration details.
              </Typography>
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
};
