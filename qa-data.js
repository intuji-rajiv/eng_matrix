// QA Engineering Competency Matrix — Data
// 4-Level Career Ladder for Quality Assurance

const QA_LEVELS = [
  { id: 1, title: 'Associate QA / Test Engineer', subtitle: 'L1', scope: 'Within task', focus: 'Test execution and basic bug reporting', autonomy: 'High supervision', color: '#60a5fa' },
  { id: 2, title: 'QA / Test Automation Engineer', subtitle: 'L2', scope: 'Within feature', focus: 'Test automation ownership and feature-level QA', autonomy: 'Medium supervision', color: '#34d399' },
  { id: 3, title: 'Senior QA / QE Engineer', subtitle: 'L3', scope: 'Within team', focus: 'Test strategy, framework design, and risk mitigation', autonomy: 'Low supervision', color: '#fbbf24' },
  { id: 4, title: 'QA Lead / Staff Quality Engineer', subtitle: 'L4', scope: 'Across teams', focus: 'Holistic quality culture and cross-team testing infrastructure', autonomy: 'Self-directed', color: '#f97316' }
];

const QA_MATRIX = [
  {
    domain: 'Test Execution & Automation',
    icon: '🧪',
    attributes: [
      {
        name: 'Manual & Exploratory Testing',
        competencies: [
          {
            theme: 'Test Case Execution',
            levels: [
              'Executes existing manual test cases following documented steps. Follows regression test suites and checklists. Reports test results accurately.',
              'Performs exploratory testing alongside scripted tests. Identifies edge cases in user stories. Validates acceptance criteria independently.',
              'Designs risk-based test strategies that optimize coverage while minimizing redundancy. Introduces non-functional testing such as basic performance, load, and security testing.',
              'Defines the overall QA strategy for a large product domain or multiple teams. Analyzes production metrics and escape bugs to overhaul testing processes.'
            ]
          },
          {
            theme: 'Bug Reporting & Defect Management',
            levels: [
              'Writes clear, reproducible bug reports with steps to reproduce, expected vs actual results, and severity classification. Follows up on open issues and verifies fixes.',
              'Classifies defects by severity and priority. Tracks defects through their lifecycle. Identifies duplicate issues and patterns in defects.',
              'Performs root cause analysis on defects. Works with developers to resolve issues efficiently. Reports on defect trends and drives prevention strategies.',
              'Manages the defect triage process across teams. Defines defect SLAs and escape-bug analysis processes. Uses defect data to drive quality improvement initiatives.'
            ]
          }
        ]
      },
      {
        name: 'Test Automation',
        competencies: [
          {
            theme: 'Automation Script Development',
            levels: [
              'Executes existing automated regression suites. Learns basic automation frameworks (e.g., Playwright, Selenium). Assists in writing simple automation scripts under guidance.',
              'Writes, maintains, and debugs stable automated test scripts for new features. Owns automation coverage for assigned feature areas.',
              'Designs and extends test automation frameworks from scratch (API, UI, Mobile). Selects appropriate tools and patterns (Page Object Model, BDD, data-driven).',
              'Integrates automated testing tightly into the DevOps CI/CD pipeline (shifting testing left). Drives test automation ROI analysis and investment decisions.'
            ]
          },
          {
            theme: 'CI/CD Test Integration',
            levels: [
              'Understands the concept of CI/CD and how tests fit into the pipeline. Triggers and monitors automated test runs.',
              'Integrates automated tests into CI/CD pipelines. Investigates and fixes flaky tests. Ensures tests provide fast feedback loops.',
              'Optimizes CI/CD test integration with parallel execution, test sharding, and selective test runs. Ensures pipeline quality gates are meaningful.',
              'Standardizes CI/CD test integration across all teams. Implements advanced pipeline patterns including canary testing and release gating.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Testing Strategy & Specialization',
    icon: '📋',
    attributes: [
      {
        name: 'Test Strategy & Planning',
        competencies: [
          {
            theme: 'Test Planning',
            levels: [
              'Learns the product domain and understands basic test plan structures. Assists in estimating test effort for individual tasks.',
              'Collaborates with developers during the sprint to define acceptance criteria. Creates test plans for features and estimates effort accurately.',
              'Develops comprehensive test strategies including scope, approach, risk mitigation, and resource planning. Drives test plan reviews.',
              'Defines the overall QA strategy for a large product domain or multiple teams. Sets quality metrics, KPIs, and release readiness criteria.'
            ]
          },
          {
            theme: 'Quality Metrics & Reporting',
            levels: [
              'Understands basic quality metrics (bug count, test pass rate). Assists in generating test reports.',
              'Tracks and reports quality metrics for assigned features. Identifies trends in test results and communicates findings.',
              'Defines and tracks quality metrics for the team. Creates quality dashboards and provides actionable insights from test data.',
              'Analyzes production metrics and escape bugs to overhaul testing processes. Establishes predictive quality analytics and executive reporting.'
            ]
          }
        ]
      },
      {
        name: 'Specialized Testing',
        competencies: [
          {
            theme: 'Performance & Load Testing',
            levels: [
              'Understands the importance of performance testing. Observes and assists in running basic performance test scripts.',
              'Runs performance tests using established tools and reports results. Identifies obvious performance bottlenecks.',
              'Introduces non-functional testing such as basic performance, load, and security testing. Uses tools like JMeter, k6, or Gatling. Designs performance test plans.',
              'Defines performance engineering strategy across teams. Establishes SLAs, performance benchmarks, and continuous performance testing in CI/CD.'
            ]
          },
          {
            theme: 'Security Testing',
            levels: [
              'Understands basic security testing concepts (OWASP Top 10). Follows security testing checklists provided by senior engineers.',
              'Performs basic security testing (input validation, authentication checks). Reports security vulnerabilities with impact assessment.',
              'Conducts security testing as part of the SDLC. Uses tools like OWASP ZAP, Burp Suite. Understands common vulnerability patterns and mitigation strategies.',
              'Integrates SAST/DAST tools into CI/CD pipelines. Defines security testing standards aligned with compliance requirements (SOC 2, GDPR).'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Collaboration & Leadership',
    icon: '👑',
    attributes: [
      {
        name: 'Cross-functional Collaboration',
        competencies: [
          {
            theme: 'Developer & Team Collaboration',
            levels: [
              'Works closely with developers and senior QA team members. Asks questions to understand requirements. Participates in sprint ceremonies.',
              'Collaborates with developers during the sprint to define acceptance criteria. Partners effectively to reproduce and resolve issues.',
              'Helps developers write better integration tests. Partners with product, DevOps, and development to ensure quality throughout the SDLC.',
              'Bridges quality across multiple teams. Drives a holistic quality culture where quality is everyone\'s responsibility, not just QA\'s.'
            ]
          },
          {
            theme: 'Mentoring & Knowledge Sharing',
            levels: [
              'Seeks guidance from senior QA engineers. Documents learnings and shares with the team when appropriate.',
              'Contributes to team knowledge base and documentation. Shares testing techniques and tool knowledge with peers.',
              'Mentors mid/junior QA engineers. Creates training materials and leads knowledge sharing sessions on testing best practices.',
              'Establishes mentoring programs and QA career development paths. Drives quality engineering culture across the organization.'
            ]
          }
        ]
      }
    ]
  }
];
