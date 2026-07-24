import type { Project, SkillCategory, Certification, Education, ArchitectureDiagram } from '../types';

export const PERSONAL_INFO = {
  name: 'Kanishk Sandilya',
  title: 'Aspiring DevOps & Cloud Engineer',
  tagline: 'Automating Cloud Infrastructure, Orchestrating Microservices & Engineering Resilient CI/CD Pipelines',
  summary:
    'DevOps and Cloud enthusiast seeking an internship or entry role to apply hands-on experience with CI/CD pipelines, containerization, and cloud infrastructure. Built and deployed multiple production-style microservices projects on AWS and Kubernetes, implementing GitOps workflows, DevSecOps gates, and full observability stacks. Skilled in IaC with Terraform, container orchestration, and monitoring tooling. Currently pursuing AWS Solutions Architect Associate (SAA-C03) certification.',
  location: 'Lucknow, UP, India (Open to Relocation)',
  availability: 'Available Immediately',
  email: 'sandilyakansihk@gmail.com',
  phone: '+91 7071043805',
  linkedin: 'https://www.linkedin.com/in/sandilyakanishk/',
  github: 'https://github.com/sandilyakanishk',
  devopsExpedition: 'https://sandilyakanishk.github.io/devops-expedition/',
  metrics: [
    { label: 'Deployment Time Cut', value: '75%', description: 'Reduced build/deploy cycle from 20 to 5 mins' },
    { label: 'Latency Reduced', value: '30%', description: 'Tuned NGINX & Helm on EKS (200ms to 140ms)' },
    { label: 'Deploy Failures Cut', value: '45%', description: 'Via Sonatype Nexus caching & DevSecOps gates' },
    { label: 'Metrics Tracked', value: '20+', description: 'Prometheus, Grafana, ELK & Loki dashboards' }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'social-media-microservices',
    title: 'Cloud-Native Social Media App (Microservices)',
    githubUrl: 'https://github.com/sandilyakanishk/Cloud-Native-Social-Media-App--Microservices-',
    date: 'June 2025 – July 2026',
    summary:
      'Production-grade microservices architecture deployed on AWS EKS with ArgoCD GitOps, parallelized Jenkins/GitHub Actions CI/CD pipelines, and full observability.',
    impactMetrics: [
      '75% Deployment Time Reduction (20m → 5m)',
      '20+ Real-time Observability Metrics',
      'Zero-Downtime GitOps Rollouts'
    ],
    highlights: [
      'Deployed production-grade microservices on AWS EKS, slashing deployment time 75% (20 to 5 minutes) through CI/CD parallelization, Docker layer caching, and a Nexus artifact proxy.',
      'Provisioned infrastructure with Terraform and Helm, defining reusable modules for VPC, EKS node groups, and IAM roles to keep environments reproducible.',
      'Connected end-to-end GitOps through ArgoCD, syncing application state directly from Git and enabling automated rollback on failed deployments.',
      'Tracked 20+ metrics via Prometheus, Grafana, ELK, and Loki stack, building dashboards for pod health, request latency, and error rates.',
      'Configured Jenkins and GitHub Actions pipelines with parallel stages, cutting build time and improving release consistency.'
    ],
    techStack: [
      'AWS EKS',
      'Kubernetes',
      'Terraform',
      'Helm',
      'ArgoCD',
      'Prometheus',
      'Grafana',
      'ELK Stack',
      'Loki',
      'Jenkins',
      'GitHub Actions',
      'Nexus',
      'Docker'
    ],
    architectureDiagramId: 'social-media-arch'
  },
  {
    id: 'ecommerce-microservices',
    title: 'E-Commerce Microservices Application',
    githubUrl: 'https://github.com/sandilyakanishk/Ecommerce-Multi-Tier-Application',
    date: 'May 2026 – June 2026',
    summary:
      'Multi-tier 6-microservice application on Kubernetes with NGINX ingress tuning, DevSecOps vulnerability scanning, and HPA dynamic autoscaling.',
    impactMetrics: [
      '30% Latency Reduction (200ms → 140ms)',
      '45% Deployment Failure Drop (9 → 5/mo)',
      'Autoscaling from 2 to 10 Replicas'
    ],
    highlights: [
      'Orchestrated 6 microservices on Kubernetes via Helm, tuning NGINX as reverse proxy and load balancer to lower response latency 30% (200ms to 140ms).',
      'Built a DevSecOps pipeline through SonarQube and Trivy, catching code smells and container vulnerabilities before merge to reduce production risk.',
      'Set up a Sonatype Nexus artifact repository to cache dependencies and container images, bringing deployment failures down 45% (9 to 5 per month).',
      'Applied HPA-based autoscaling on liveness and readiness probes, scaling replicas 2 to 10 on a 70% CPU threshold under variable load.'
    ],
    techStack: [
      'Kubernetes',
      'Helm',
      'NGINX Ingress',
      'SonarQube',
      'Trivy',
      'Sonatype Nexus',
      'HPA',
      'Docker',
      'Prometheus'
    ],
    architectureDiagramId: 'ecommerce-arch'
  },
  {
    id: 'iac-aws-eks',
    title: 'Infrastructure as Code – AWS EKS & CI/CD Pipeline',
    githubUrl: 'https://github.com/sandilyakanishk/Infrastructure-as-Code---AWS-EKS---CICD-Pipeline',
    date: 'Mar 2026 – April 2026',
    summary:
      'Modular Terraform infrastructure repository with remote state locking and automated AWS CodePipeline drift control.',
    impactMetrics: [
      'Zero Duplicate Terraform Provisioning',
      'S3 + DynamoDB Remote Locking',
      'Automated End-to-End Drift Detection'
    ],
    highlights: [
      'Wrote reusable Terraform modules for VPC, EKS, RDS, and IAM, cutting duplicate provisioning code and standardizing environment setup across projects.',
      'Managed Terraform remote state with locking to prevent conflicting concurrent applies during infrastructure changes.',
      'Automated infrastructure provisioning end-to-end with AWS CodePipeline, reducing manual setup steps and configuration drift between environments.'
    ],
    techStack: ['Terraform', 'AWS VPC', 'AWS EKS', 'AWS RDS', 'AWS IAM', 'AWS CodePipeline', 'S3', 'DynamoDB'],
    architectureDiagramId: 'iac-arch'
  },
  {
    id: 'cloud-migration-automation',
    title: 'Cloud Migration & Automation Scripts',
    githubUrl: 'https://github.com/sandilyakanishk/Cloud-Migration---Automation-Scripts',
    date: 'Jan 2026 – Feb 2026',
    summary:
      'Cross-cloud AWS to GCP lift-and-shift architecture paired with automated Serverless Python cleanup jobs and centralized credential security.',
    impactMetrics: [
      'AWS-to-GCP Multi-Cloud VPC Setup',
      'Automated Resource Cleanup Jobs',
      'Centralized Credential Security'
    ],
    highlights: [
      'Practiced AWS-to-GCP lift-and-shift migration patterns, configuring VPCs and firewall rules for cross-cloud compatibility.',
      'Wrote Python automation scripts using AWS Lambda and EventBridge to handle recurring operational tasks such as resource cleanup and scheduled jobs.',
      'Used AWS Secrets Manager and CloudWatch to centralize credential storage and monitor scheduled job execution and failures.'
    ],
    techStack: [
      'AWS Lambda',
      'AWS EventBridge',
      'AWS Secrets Manager',
      'AWS CloudWatch',
      'GCP GCE',
      'GCP VPC',
      'Python',
      'Bash'
    ],
    architectureDiagramId: 'migration-arch'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Cloud Platforms',
    iconName: 'Cloud',
    skills: [
      { name: 'AWS (EC2, VPC, IAM, EKS, S3, RDS, Lambda, EventBridge, Secrets Manager, CloudWatch)', level: 'Advanced', highlight: true },
      { name: 'GCP (GCE, GCS, VPC, Firewall Rules, Cloud DNS)', level: 'Proficient' },
      { name: 'AWS Solutions Architect Associate (SAA-C03)', level: 'Pursuing', highlight: true }
    ]
  },
  {
    category: 'Containers & Orchestration',
    iconName: 'Box',
    skills: [
      { name: 'Docker', level: 'Advanced', highlight: true },
      { name: 'Kubernetes', level: 'Advanced', highlight: true },
      { name: 'Helm', level: 'Advanced', highlight: true },
      { name: 'AWS EKS', level: 'Advanced', highlight: true },
      { name: 'Autoscaling (HPA / VPA)', level: 'Proficient' },
      { name: 'Persistent Volumes & StorageClasses', level: 'Proficient' }
    ]
  },
  {
    category: 'CI/CD & GitOps',
    iconName: 'GitBranch',
    skills: [
      { name: 'Jenkins', level: 'Advanced', highlight: true },
      { name: 'GitHub Actions', level: 'Advanced', highlight: true },
      { name: 'GitLab CI', level: 'Proficient' },
      { name: 'ArgoCD & GitOps Workflows', level: 'Advanced', highlight: true },
      { name: 'Argo Rollouts', level: 'Proficient' }
    ]
  },
  {
    category: 'IaC & Configuration',
    iconName: 'Layers',
    skills: [
      { name: 'Terraform (Modules, Workspaces, Remote State)', level: 'Advanced', highlight: true },
      { name: 'Ansible Playbooks', level: 'Proficient' },
      { name: 'Infrastructure as Code Principles', level: 'Advanced' }
    ]
  },
  {
    category: 'DevSecOps & Security',
    iconName: 'ShieldCheck',
    skills: [
      { name: 'SonarQube (Code Quality)', level: 'Proficient', highlight: true },
      { name: 'Trivy (Container Security)', level: 'Proficient', highlight: true },
      { name: 'Sonatype Nexus Artifact Manager', level: 'Proficient' },
      { name: 'AWS Secrets Manager', level: 'Advanced' },
      { name: 'GitLab Protected Variables', level: 'Proficient' }
    ]
  },
  {
    category: 'Monitoring & Observability',
    iconName: 'Activity',
    skills: [
      { name: 'Prometheus', level: 'Advanced', highlight: true },
      { name: 'Grafana Dashboards', level: 'Advanced', highlight: true },
      { name: 'ELK Stack (Elasticsearch, Logstash, Kibana)', level: 'Proficient', highlight: true },
      { name: 'Loki Log Aggregation', level: 'Proficient' },
      { name: 'AWS CloudWatch Metrics & Alarms', level: 'Advanced' }
    ]
  },
  {
    category: 'Languages, Scripting & OS',
    iconName: 'Code',
    skills: [
      { name: 'Python Automation', level: 'Advanced', highlight: true },
      { name: 'Bash & Shell Scripting', level: 'Advanced', highlight: true },
      { name: 'Linux Administration (Ubuntu, Amazon Linux, CentOS)', level: 'Advanced', highlight: true }
    ]
  },
  {
    category: 'Networking & Architecture',
    iconName: 'Network',
    skills: [
      { name: 'NGINX Reverse Proxy & Ingress', level: 'Advanced', highlight: true },
      { name: 'Load Balancing & SSL/TLS', level: 'Advanced' },
      { name: 'Git & Version Control', level: 'Advanced' },
      { name: 'Microservices Architecture Design', level: 'Advanced', highlight: true },
      { name: 'Agile & Scrum Methodologies', level: 'Proficient' }
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'pw-skills-devops',
    title: 'DevOps and Cloud Computing Course',
    issuer: 'PW Skills',
    verifyUrl: 'https://pwskills.com/learn/certificate/f67c95af-7ebe-41b8-92d8-38c5d23653b6/?isCareerPath=true',
    badgeColor: '#2563EB',
    skillsCovered: ['Docker', 'Kubernetes', 'AWS', 'CI/CD Pipelines', 'Terraform', 'Monitoring']
  },
  {
    id: 'cisco-ccna',
    title: 'CCNA (Cisco Certified Network Associate)',
    issuer: 'Cisco',
    verifyUrl: 'https://www.linkedin.com/in/sandilyakanishk/overlay/Certifications/1120874118/treasury/?profileId=ACoAAD6ywZkBPy4SNim8oStFeCjdMN21MkgKy7Y',
    badgeColor: '#0EA5E9',
    skillsCovered: ['IP Routing & Switching', 'Subnetting', 'Network Security', 'VLANs', 'TCP/IP Architecture']
  },
  {
    id: 'aws-saa-c03',
    title: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
    issuer: 'Amazon Web Services (AWS)',
    status: 'Currently Pursuing',
    verifyUrl: 'https://github.com/sandilyakanishk',
    badgeColor: '#F59E0B',
    skillsCovered: ['High Availability', 'Resilient Architecture', 'Cost Optimization', 'Multi-Tier Cloud Design']
  }
];

export const EDUCATION: Education[] = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Amity University',
    location: 'Lucknow, India',
    period: 'Aug 2021 – Aug 2024',
    details: [
      'Specialized in Computer Science Fundamentals, Data Structures, Networking, and Systems Architecture.',
      'DevOps and Cloud Computing Certification from PW Skills.',
      'CCNA Networking Certification from Cisco.'
    ]
  }
];

export const ARCHITECTURE_DIAGRAMS: ArchitectureDiagram[] = [
  {
    id: 'social-media-arch',
    title: 'Cloud-Native Social Media App Microservices Topology',
    subtitle: 'AWS EKS + ArgoCD GitOps Sync + DevSecOps Pipeline + Prometheus/Grafana Stack',
    nodes: [
      { id: 'git', label: 'GitHub Repository', type: 'tool', description: 'Application Code & Helm Charts Manifests', tech: 'Git / GitHub', x: 50, y: 100 },
      { id: 'jenkins', label: 'Jenkins / GH Actions', type: 'pipeline', description: 'Parallel build, lint & unit test execution', tech: 'CI Pipeline', x: 220, y: 100 },
      { id: 'nexus', label: 'Sonatype Nexus', type: 'tool', description: 'Container Image Caching & Artifact Proxy', tech: 'Artifact Registry', x: 390, y: 100 },
      { id: 'argocd', label: 'ArgoCD Operator', type: 'tool', description: 'Declarative GitOps controller syncing Git -> EKS', tech: 'ArgoCD', x: 560, y: 100 },
      { id: 'ingress', label: 'NGINX Ingress Controller', type: 'gateway', description: 'TLS Termination & L7 Load Balancing', tech: 'NGINX Ingress', x: 730, y: 100 },
      
      { id: 'auth-svc', label: 'Auth Microservice', type: 'service', description: 'JWT Authentication & Session handling', tech: 'Node.js / Docker', x: 180, y: 280 },
      { id: 'user-svc', label: 'User & Post Microservice', type: 'service', description: 'Posts CRUD & User Feed management', tech: 'Python / Flask', x: 420, y: 280 },
      { id: 'notif-svc', label: 'Notification Service', type: 'service', description: 'Real-time WebSocket & Async alerts', tech: 'Go / Docker', x: 660, y: 280 },
      
      { id: 'prom', label: 'Prometheus Server', type: 'tool', description: 'Scrapes 20+ pod metrics & cluster health', tech: 'Prometheus Metrics', x: 250, y: 440 },
      { id: 'grafana', label: 'Grafana Dashboards', type: 'tool', description: 'Latency, CPU/Memory & Error rate visualizer', tech: 'Grafana', x: 450, y: 440 },
      { id: 'loki', label: 'Loki + ELK Stack', type: 'tool', description: 'Centralized log aggregation & search', tech: 'Loki & Elasticsearch', x: 650, y: 440 }
    ],
    connections: [
      { from: 'git', to: 'jenkins', label: 'Webhook Push' },
      { from: 'jenkins', to: 'nexus', label: 'Push Images' },
      { from: 'nexus', to: 'argocd', label: 'Pull Verified Images' },
      { from: 'argocd', to: 'ingress', label: 'Sync State' },
      { from: 'ingress', to: 'auth-svc', label: '/api/auth' },
      { from: 'ingress', to: 'user-svc', label: '/api/posts' },
      { from: 'ingress', to: 'notif-svc', label: '/ws/notif' },
      { from: 'auth-svc', to: 'prom', label: 'Metrics' },
      { from: 'user-svc', to: 'prom', label: 'Metrics' },
      { from: 'notif-svc', to: 'prom', label: 'Metrics' },
      { from: 'prom', to: 'grafana', label: 'Query Data' },
      { from: 'user-svc', to: 'loki', label: 'Log Stream' }
    ]
  },
  {
    id: 'ecommerce-arch',
    title: 'E-Commerce 6-Microservice DevSecOps & HPA Architecture',
    subtitle: 'Kubernetes Cluster with SonarQube, Trivy, Nexus & CPU-based Horizontal Pod Autoscaler',
    nodes: [
      { id: 'dev', label: 'Developer Commit', type: 'tool', description: 'Git Push to main branch', tech: 'Git', x: 60, y: 120 },
      { id: 'sonar', label: 'SonarQube Gate', type: 'pipeline', description: 'Static Code Analysis & Code Smell Check', tech: 'SonarQube', x: 260, y: 120 },
      { id: 'trivy', label: 'Trivy Scanner', type: 'pipeline', description: 'Container Vulnerability & CVE Scan', tech: 'Trivy Security', x: 460, y: 120 },
      { id: 'nexus2', label: 'Nexus Registry', type: 'tool', description: 'Artifact caching (-45% deploy failure)', tech: 'Nexus Repo', x: 660, y: 120 },
      { id: 'k8s', label: 'Kubernetes Cluster', type: 'cloud', description: '6 Microservices managed via Helm', tech: 'K8s Nodes', x: 360, y: 290 },
      { id: 'hpa', label: 'HPA Controller', type: 'tool', description: 'Auto-scales 2 to 10 pods at >70% CPU', tech: 'Kubernetes HPA', x: 660, y: 290 }
    ],
    connections: [
      { from: 'dev', to: 'sonar', label: 'Trigger CI' },
      { from: 'sonar', to: 'trivy', label: 'Quality Gate Passed' },
      { from: 'trivy', to: 'nexus2', label: 'Clean Image Push' },
      { from: 'nexus2', to: 'k8s', label: 'Helm Deployment' },
      { from: 'hpa', to: 'k8s', label: 'Scale Replicas (2-10)' }
    ]
  },
  {
    id: 'iac-arch',
    title: 'AWS EKS Infrastructure as Code (Terraform + CodePipeline)',
    subtitle: 'Modular Infrastructure with Remote S3/DynamoDB Lock and Automated Drift Control',
    nodes: [
      { id: 'tf-code', label: 'Terraform Code', type: 'tool', description: 'VPC, EKS, RDS, and IAM reusable modules', tech: 'HCL / Terraform', x: 80, y: 140 },
      { id: 'tf-state', label: 'S3 + DynamoDB State', type: 'database', description: 'Remote state storage with state locking', tech: 'AWS S3 / DynamoDB', x: 300, y: 140 },
      { id: 'codepipeline', label: 'AWS CodePipeline', type: 'pipeline', description: 'Automated Plan, Apply & Drift control', tech: 'AWS Pipeline', x: 520, y: 140 },
      { id: 'aws-vpc', label: 'AWS Production VPC', type: 'cloud', description: 'Public/Private Subnets, NAT Gateway & EKS Cluster', tech: 'AWS Infrastructure', x: 740, y: 140 }
    ],
    connections: [
      { from: 'tf-code', to: 'tf-state', label: 'Acquire State Lock' },
      { from: 'tf-state', to: 'codepipeline', label: 'Validate Plan' },
      { from: 'codepipeline', to: 'aws-vpc', label: 'Terraform Apply' }
    ]
  }
];
