// People and Culture Competency Matrix — Data
// 3-Level Career Ladder for People and Culture

const PEOPLE_CULTURE_LEVELS = [
  { id: 1, title: 'People and Culture Specialist', subtitle: 'L2', scope: '', focus: 'Culture initiatives, onboarding, and employee engagement', autonomy: 'Medium supervision', color: '#8b5cf6' },
  { id: 2, title: 'Senior People and Culture Specialist', subtitle: 'L3', scope: '', focus: 'Strategic culture design, DEI leadership, and talent development', autonomy: 'Low supervision', color: '#7c3aed' },
  { id: 3, title: 'Head of People and Culture', subtitle: 'L4', scope: '', focus: 'Enterprise culture strategy, executive advisory, and organizational design', autonomy: 'Self-directed', color: '#6d28d9' }
];

const PEOPLE_CULTURE_MATRIX = [
  {
    domain: 'Engagement & Culture',
    icon: '💜',
    attributes: [
      {
        name: 'Employee Engagement & Retention',
        competencies: [
          {
            theme: 'Employee Net Promoter Score (eNPS)',
            levels: [
              'Core Values Alignment: 100% aligned across the team.',
              'Maintain an eNPS of +30 above.',
              'Maintain an eNPS of +45.'
            ]
          },
          {
            theme: 'Turnover & Retention',
            levels: [
              'Core Values Alignment: 100% aligned. Focus on building a values-driven culture that supports retention.',
              'Core Values Alignment: 100% aligned. Support data-driven retention strategies.',
              'Regrettable Voluntary Turnover Rate: <8% Annually. Architect company-wide retention and wellness initiatives.'
            ]
          },
          {
            theme: 'Internal Communication',
            levels: [
              'Write, design, and distribute engaging internal newsletters. Keep the team informed and aligned.',
              'Internal Communication Engagement: 85% open or read rate on internal communications.',
              'Internal Communication Alignment Index: Achieve an 85%+ score in annual surveys measuring how clearly employees understand company strategy and values.'
            ]
          }
        ]
      },
      {
        name: 'Employer Brand & Social Media',
        competencies: [
          {
            theme: 'Social Media Engagement',
            levels: [
              'Increase LinkedIn followers by 50 monthly and maintain a minimum 5% engagement rate on \'Life at\' posts to ensure content resonance.',
              'Increase LinkedIn followers by 50% monthly and maintain a minimum 10% engagement rate on \'Life at\' posts to ensure content resonance.',
              'Public Sentiment and Brand Rating: Achieve and protect a high public rating on workplace review by >85%.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Operations & Compliance',
    icon: '📋',
    attributes: [
      {
        name: 'Onboarding & Compliance',
        competencies: [
          {
            theme: 'Onboarding Completion Rate',
            levels: [
              'Ensuring 100% of new hires complete mandatory legal checklists within their first week.',
              'Ensuring 100% of new hires complete mandatory legal checklists within their first week.',
              'Time-to-Productivity: 15 days for a new hire to reach full operational efficiency.'
            ]
          },
          {
            theme: 'Compliance Audit Score',
            levels: [
              '100% legally compliant.',
              '100% legally compliant. Zero legal or compliance errors in documentation.',
              'Compliance Audit Cleanliness: Maintain a record of zero major findings, penalties or fines.'
            ]
          },
          {
            theme: 'Policy Adoption & Document Compliance',
            levels: [
              'Assist in drafting, updating, and organising company policies, employee handbooks, and administrative SOPs.',
              'Draft SOPs for the People & Culture team. Document Accuracy: Zero legal or compliance errors.',
              'Policy Adoption and Document Compliance: 100% on-time rollout and legal sign-off in operating regions.'
            ]
          }
        ]
      },
      {
        name: 'Budget & Vendor Management',
        competencies: [
          {
            theme: 'Procurement Budget Variance',
            levels: [
              'Tracking actual spend vs. budgeted spend for culture initiatives and HR tools. Stays within the +/- 5% variance target.',
              'Tracking actual spend vs. budgeted spend for culture initiatives and HR tools. Stays within the +/- 5% variance target.',
              'People and Culture Budget Variance: Operate within 3% changes of the allocated annual budget.'
            ]
          },
          {
            theme: 'Vendor Performance',
            levels: [
              'Maintain a Vendor Satisfaction Score of 90/100. Conduct quarterly reviews to ensure all vendors meet specified SLAs and cost-efficiency targets.',
              'Maintain a Vendor Satisfaction Score of 90/100. Conduct quarterly reviews to ensure all vendors meet specified SLAs and cost-efficiency targets.',
              'Oversee high-level negotiations and relationships with premium vendors, global insurance brokers, Employer of Record (EOR) services, and enterprise software providers.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Data & Systems',
    icon: '📊',
    attributes: [
      {
        name: 'HRIS & People Data',
        competencies: [
          {
            theme: 'HRIS Data Integrity',
            levels: [
              'Maintain accurate employee files, update the HRIS, and ensure compliance with local labor laws.',
              'HRIS Data Integrity: 100% accuracy and up-to-date status. Own the administrative integrity of the HRIS.',
              'Analyse organisational health using data-driven insights (e.g., eNPS, pulse surveys, turnover trends) and architect company-wide retention and wellness initiatives.'
            ]
          }
        ]
      }
    ]
  }
];
