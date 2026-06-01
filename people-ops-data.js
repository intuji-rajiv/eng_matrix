// People Operation Competency Matrix — Data
// 3-Level Career Ladder for People Operations

const PEOPLE_OPS_LEVELS = [
  { id: 1, title: 'People Operations Manager', subtitle: 'L3', scope: '', focus: 'Operational HR execution, compliance, and office management', autonomy: 'Medium supervision', color: '#f59e0b' },
  { id: 2, title: 'Senior People Operations Manager', subtitle: 'L4', scope: '', focus: 'Strategic HR leadership, budget management, and process optimization', autonomy: 'Low supervision', color: '#f97316' },
  { id: 3, title: 'People Operations Director', subtitle: 'L5', scope: '', focus: 'Enterprise people strategy, financial oversight, and systems architecture', autonomy: 'Self-directed', color: '#ef4444' }
];

const PEOPLE_OPS_MATRIX = [
  {
    domain: 'People & Talent',
    icon: '👥',
    attributes: [
      {
        name: 'Retention & Engagement',
        competencies: [
          {
            theme: 'Voluntary Turnover Rate',
            levels: [
              '<5% annually for high-performing employees. Regrettable Turnover Rate: 0% of top-performing or high-potential employees.',
              'Employee Retention Rate: Voluntary turnover below 10% annually.',
              'Annual Turnover Rate: Voluntary turnover <10%. Regrettable Turnover Rate: 0%.'
            ]
          },
          {
            theme: 'Employee Net Promoter Score (eNPS)',
            levels: [
              'Above +30 score.',
              '80% engagement rate.',
              'Maintain an eNPS above +30.'
            ]
          },
          {
            theme: 'Pulse Survey & Engagement',
            levels: [
              'Pulse Survey Participation and Engagement Scores: 100% participation.',
              'Internal Team Goal (OKR) Completion Rate: 80% achievement rate on quarterly goals set for direct reports.',
              'Internal Team Goal (OKR) Completion Rate: 80% achievement rate on quarterly goals.'
            ]
          }
        ]
      },
      {
        name: 'Onboarding & Employee Lifecycle',
        competencies: [
          {
            theme: 'Time-to-Productivity',
            levels: [
              'Onboarding Efficiency: Measured by 15-30-60-90 day manager satisfaction surveys.',
              'Onboarding Efficiency: Measured by 15-30-60-90 day manager satisfaction surveys.',
              'Onboarding Efficiency: Measured by 15-30-60-90 day manager satisfaction surveys.'
            ]
          },
          {
            theme: 'Benefits Utilisation & ROI',
            levels: [
              '100% participation in company benefits and perks. High satisfaction rating on benefits while successfully negotiating vendor renewals to minimise cost increases.',
              '100% participation in company benefits and perks. High satisfaction rating on benefits while successfully negotiating vendor renewals to minimise cost increases.',
              'Oversee benefits administration while aligning headcount costs with company budgets.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Financial Operations',
    icon: '💰',
    attributes: [
      {
        name: 'Payroll & Budget Management',
        competencies: [
          {
            theme: 'Payroll Accuracy',
            levels: [
              'Payroll Accuracy Rate: 100% error-free payroll cycles (ensuring zero late payments, incorrect deductions, or tax filing penalties).',
              'Payroll Accuracy Rate: 100% error-free payroll cycles (ensuring zero late payments, incorrect deductions, or tax filing penalties).',
              'Payroll Accuracy and On-Time Delivery: 100% accuracy and on-time processing every single month.'
            ]
          },
          {
            theme: 'Budget Variance',
            levels: [
              'Budget Variance (People & Admin): Keep actual spending within 5% of the approved quarterly/annual HR and office administration budgets.',
              'Budget Variance (People & Admin): Keep actual spending within 5% of the approved quarterly/annual HR and office administration budgets.',
              'Budget Adherence: Variances between the budgeted and actual spend kept under 5%.'
            ]
          },
          {
            theme: 'Financial Reconciliation',
            levels: [
              'Perform weekly or monthly reconciliations of corporate credit card statements and petty cash reserves against actual receipts.',
              'Perform weekly or monthly reconciliations of corporate credit card statements and petty cash reserves against actual receipts.',
              'Financial Reconciliation Time: Weekly reconciliation. Expense Discrepancy Rate: 1% unexplained or missing receipts in petty cash or expense tracking.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Compliance & Systems',
    icon: '📋',
    attributes: [
      {
        name: 'HR Compliance & Audit',
        competencies: [
          {
            theme: 'HR Compliance & Audit Score',
            levels: [
              '100% compliance rating on internal/external legal audits, up-to-date employee handbooks, and timely mandatory training completion.',
              '100% compliance rating on internal/external legal audits, up-to-date employee handbooks, and timely mandatory training completion.',
              'ISO QMS Audit Readiness and Compliance: Zero major non-conformances during internal and external audits.'
            ]
          }
        ]
      }
    ]
  }
];
