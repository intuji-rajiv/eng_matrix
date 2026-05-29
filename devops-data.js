// DevOps Engineering Competency Matrix — Data
// 4-Level Career Ladder for DevOps Engineering

const DEVOPS_LEVELS = [
  { id: 1, title: 'Associate DevOps / Cloud Engineer', subtitle: 'L1', scope: 'Within task', focus: 'Learning infrastructure tools and handling basic operations', autonomy: 'High supervision', color: '#60a5fa' },
  { id: 2, title: 'DevOps / Systems Engineer', subtitle: 'L2', scope: 'Within service', focus: 'Pipeline maintenance and environment stability', autonomy: 'Medium supervision', color: '#34d399' },
  { id: 3, title: 'Senior DevOps / SRE', subtitle: 'L3', scope: 'Within team', focus: 'Scalability, reliability, and automation of everything', autonomy: 'Low supervision', color: '#fbbf24' },
  { id: 4, title: 'Principal / Staff DevOps Engineer', subtitle: 'L4', scope: 'Across teams', focus: 'Developer platform strategy and cloud cost/security governance', autonomy: 'Self-directed', color: '#f97316' }
];

const DEVOPS_MATRIX = [
  {
    domain: 'Infrastructure & Cloud',
    icon: '☁️',
    attributes: [
      {
        name: 'Cloud Infrastructure',
        competencies: [
          {
            theme: 'Cloud Platforms & Resources',
            levels: [
              'Assists in provisioning user access, environments, and basic cloud resources. Learns cloud fundamentals (AWS, Azure, or GCP) and core services.',
              'Manages containerized applications (Docker) and handles basic orchestration (Kubernetes). Provisions and manages cloud resources independently.',
              'Designs highly available, auto-scaling cloud infrastructure architectures. Implements multi-environment setups and optimizes resource utilization.',
              'Architects the internal developer platform (IDP) to maximize engineering velocity and autonomy. Sets company-wide standards for multi-region disaster recovery.'
            ]
          },
          {
            theme: 'Infrastructure as Code',
            levels: [
              'Modifies existing Infrastructure as Code (IaC) files (e.g., Terraform, CloudFormation). Learns IaC concepts and follows existing patterns.',
              'Writes and maintains IaC modules for standard infrastructure patterns. Follows team conventions for state management and drift detection.',
              'Designs reusable IaC modules with automated validation. Implements state management, drift detection, and policy-as-code patterns.',
              'Defines company-wide IaC standards and governance. Creates shared module ecosystems and compliance automation frameworks.'
            ]
          }
        ]
      },
      {
        name: 'Containerization & Orchestration',
        competencies: [
          {
            theme: 'Containers & Kubernetes',
            levels: [
              'Understands containerization concepts. Can build and run basic Docker containers with guidance from senior engineers.',
              'Manages containerized applications (Docker) and handles basic orchestration (Kubernetes). Writes Dockerfiles and manages container images.',
              'Designs containerized architectures. Manages Kubernetes clusters, writes Helm charts, and implements service mesh and GitOps patterns.',
              'Architects the container platform strategy across the organization. Drives adoption of advanced patterns (operators, service mesh, multi-cluster).'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'CI/CD & Automation',
    icon: '🔄',
    attributes: [
      {
        name: 'Pipeline Engineering',
        competencies: [
          {
            theme: 'CI/CD Pipelines',
            levels: [
              'Assists in basic CI/CD pipeline configuration. Learns tools like GitHub Actions, GitLab CI, or Jenkins. Runs deployments with guidance.',
              'Builds and maintains CI/CD pipelines (e.g., GitHub Actions, GitLab CI, Jenkins). Implements build, test, and deploy stages.',
              'Designs advanced CI/CD pipelines with quality gates, artifact management, and deployment strategies (canary, blue-green, rolling).',
              'Defines company-wide CI/CD platform strategy. Implements multi-product release coordination and deployment analytics.'
            ]
          },
          {
            theme: 'Automation & Scripting',
            levels: [
              'Writes basic scripts (Bash, Python) for routine tasks. Assists in automating simple operational workflows.',
              'Troubleshoots complex deployment failures and environment drift. Automates routine operational tasks for log analysis and health checks.',
              'Develops comprehensive automation frameworks. Automates complex workflows including incident response, scaling, and self-healing infrastructure.',
              'Drives major FinOps initiatives (cloud cost optimization) saving the business significant capital. Implements AIOps and predictive automation.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Reliability & Security',
    icon: '🛡️',
    attributes: [
      {
        name: 'Observability & Incident Management',
        competencies: [
          {
            theme: 'Monitoring & Observability',
            levels: [
              'Monitors system health, alerts, and responds to basic incidents using playbooks. Learns monitoring tools and dashboards.',
              'Sets up monitoring and alerting for services. Uses tools like Prometheus, Grafana, or Datadog for service health tracking.',
              'Implements comprehensive observability (logging, metrics, tracing via Prometheus, Grafana, Datadog). Defines SLOs and error budgets.',
              'Defines company-wide observability platform strategy. Ensures all services are observable with meaningful SLOs and executive dashboards.'
            ]
          },
          {
            theme: 'Incident Management',
            levels: [
              'Monitors system health, alerts, and responds to basic incidents using playbooks. Documents incident timelines and escalates appropriately.',
              'Responds to incidents independently. Performs troubleshooting and identifies root causes. Writes basic post-incident summaries.',
              'Leads incident response, conducts blameless post-mortems, and minimizes MTTR (Mean Time to Resolution). Implements chaos engineering and game days.',
              'Defines company-wide incident management framework. Establishes cross-team war rooms, runbook standards, and continuous improvement from incidents.'
            ]
          }
        ]
      },
      {
        name: 'Security & Compliance',
        competencies: [
          {
            theme: 'Infrastructure Security',
            levels: [
              'Follows security best practices. Assists in applying patches, managing backups, and basic access control under guidance.',
              'Implements basic security controls (IAM policies, network security groups, encryption). Manages secrets and credentials.',
              'Designs secure infrastructure architectures. Implements vulnerability scanning, compliance controls, and DevSecOps shift-left practices.',
              'Sets company-wide standards for cloud security, compliance, and multi-region disaster recovery. Manages vendor security assessments.'
            ]
          },
          {
            theme: 'Disaster Recovery & Business Continuity',
            levels: [
              'Understands the importance of backups and disaster recovery. Assists in backup verification and follows DR procedures.',
              'Implements backup strategies and assists in DR testing. Documents recovery procedures and validates basic RPO/RTO targets.',
              'Designs and implements disaster recovery plans. Conducts regular DR drills and validates RPO/RTO targets. Implements multi-region redundancy.',
              'Architects company-wide DR and business continuity strategy with automated failover, regulatory compliance, and executive reporting.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Leadership & Collaboration',
    icon: '👑',
    attributes: [
      {
        name: 'Team & Process',
        competencies: [
          {
            theme: 'Documentation & Knowledge Sharing',
            levels: [
              'Maintains accurate documentation of processes, scripts, and configurations. Documents learnings and shares knowledge when appropriate.',
              'Creates runbooks and operational guides. Contributes to team knowledge base and wikis. Shares troubleshooting techniques.',
              'Establishes documentation standards for the team. Creates architecture decision records (ADRs), system design docs, and onboarding guides.',
              'Defines company-wide documentation standards. Creates self-service developer portals and drives external thought leadership.'
            ]
          },
          {
            theme: 'Mentoring & Team Development',
            levels: [
              'Shadows senior engineers to learn. Actively seeks feedback and applies it to improve skills and processes.',
              'Mentors new team members on tools and processes. Shares knowledge proactively during code reviews and pairing sessions.',
              'Mentors DevOps engineers across the team. Creates training materials and leads knowledge sharing sessions.',
              'Builds the DevOps leadership pipeline. Defines training strategy, career development paths, and professional development programs.'
            ]
          }
        ]
      }
    ]
  }
];
