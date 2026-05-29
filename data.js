// Engineering Competency Matrix — Data
// 7-Level Career Ladder aligned with SFIA 9 / IEEE SWEBOK / IEC 62443

const LEVELS = [
  { id: 1, title: 'Associate Software Engineer', subtitle: 'Entry Level / L1', sfia: 'SFIA 2 — Assist', scope: 'Within task', focus: 'Learning, execution, and foundational skills', autonomy: 'High supervision', color: '#60a5fa' },
  { id: 2, title: 'Software Engineer III', subtitle: 'Mid-Level / L2', sfia: 'SFIA 3 — Apply', scope: 'Within epic', focus: 'Independent execution and reliable delivery', autonomy: 'Medium supervision', color: '#34d399' },
  { id: 3, title: 'Senior Software Engineer', subtitle: 'L3', sfia: 'SFIA 4 — Enable', scope: 'Within team', focus: 'Problem-solving, autonomy, and tactical design', autonomy: 'Low supervision', color: '#fbbf24' },
  { id: 4, title: 'Lead Software Engineer', subtitle: 'L4', sfia: 'SFIA 5 — Ensure/Advise', scope: 'Team & stakeholders', focus: 'Technical leadership and multi-team alignment', autonomy: 'Self-directed', color: '#f97316' },
  { id: 5, title: 'Staff Software Engineer', subtitle: 'L5', sfia: 'SFIA 6 — Initiate', scope: 'Across teams', focus: 'Deep technical focus and org-wide standards', autonomy: 'Entirely self-directed', color: '#f472b6' },
  { id: 6, title: 'Principal Engineer', subtitle: 'L6', sfia: 'SFIA 7 — Set Strategy', scope: 'Across organization', focus: 'Org-wide technical vision and strategy', autonomy: 'Defines direction', color: '#a78bfa' },
  { id: 7, title: 'Solutions Architect', subtitle: 'L7', sfia: 'SFIA 7 — Set Strategy', scope: 'Business & ecosystem', focus: 'System-wide design, business alignment, and technology integration', autonomy: 'Strategic — intersection of product, business & engineering', color: '#2dd4bf' }
];

const MATRIX = [
  {
    domain: 'Technical Skills',
    icon: '⚙️',
    attributes: [
      {
        name: 'Quality & Testing',
        competencies: [
          {
            theme: 'Writing Code',
            levels: [
              'Writes code with testability, readability, edge cases, and errors in mind.',
              'Consistently writes functions that are easily testable, easily understood by other developers, and accounts for edge cases and errors. Uses docstrings effectively.',
              'Consistently writes production-ready code that is easily testable, easily understood by other developers, and accounts for edge cases and errors. Understands when it is appropriate to leave comments, but biases towards self-documenting code.',
              'Consistently writes production-ready code that is easily testable and accounts for edge cases and errors. Champions self-documenting code practices within their team. Guides teammates on code quality standards.',
              'Sets and enforces code quality standards across multiple teams. Reviews and improves coding guidelines to ensure consistency, readability, and maintainability at scale.',
              'Defines organization-wide coding standards and best practices. Ensures all engineering output meets production-grade quality. Drives adoption of tools and processes that elevate code quality across the organization.',
              'Defines and evolves organization-wide code quality standards. Evaluates and adopts new languages, frameworks, and paradigms that improve developer productivity and system reliability across the business.'
            ]
          },
          {
            theme: 'Testing',
            levels: [
              'Knows the testing pyramid. Writes unit tests, sometimes with help from more senior engineers.',
              'Understands the testing pyramid, writes unit tests in accordance with it, as well as higher level tests with help from more senior engineers. Always tests expected edge cases and errors as well as the happy path.',
              'Understands the testing pyramid, and writes unit tests as well as higher level tests in accordance with it. Always writes tests to handle expected edge cases and errors gracefully, as well as happy paths.',
              'Understands their team\'s testing approach, and uses quality metrics to identify gaps. Works with their team to recommend solutions in accordance with accepted testing frameworks and the testing pyramid.',
              'Understands the testing approach of several teams, and uses quality metrics to identify gaps. Works with those teams to recommend solutions. Influences organization-wide testing strategy.',
              'Understands organizational testing approach, and uses quality metrics to identify gaps. Works with all teams to recommend solutions. Drives organization-wide testing strategy.',
              'Defines the holistic quality assurance strategy across the technology ecosystem, including third-party integrations and vendor systems. Ensures testing practices comply with industry standards (ISO/IEC 25010) and contractual SLAs.'
            ]
          }
        ]
      },
      {
        name: 'Debugging & Observability',
        competencies: [
          {
            theme: 'Debugging',
            levels: [
              'Understands the basics of debugging and the tools used for it.',
              'Uses a systematic approach to debug issues located within a single service.',
              'Proficient at using systematic debugging to diagnose all issues located to a single service. Uses systematic debugging to diagnose cross-service issues, sometimes with help from more senior engineers.',
              'Proficient at using systematic debugging to diagnose all issues within the scope of their domain.',
              'Proficient at using systematic debugging to diagnose all issues within a set of related domains.',
              'Leads incident response across the engineering organization as needed. Uses systematic debugging to diagnose issues across the organization.',
              'Establishes and governs incident response frameworks across the entire technology landscape, including external vendor systems and cloud infrastructure. Drives root cause analysis practices that inform architectural decisions.'
            ]
          },
          {
            theme: 'Observability',
            levels: [
              'Is learning about monitoring and operational concepts. Understands that systems need to be observed to ensure reliability.',
              'Is aware of the organization\'s monitoring philosophy and the operational data for their team\'s domain.',
              'Helps tune and change the monitoring on their team accordingly. Uses operational data as a basis for suggesting stability and performance improvements.',
              'Drives monitoring work on their team based on the organization\'s monitoring philosophy. Uses operational data to drive changes for stability and performance improvements.',
              'Fosters a culture of observability across several teams and helps them use operational data to improve stability and performance.',
              'Fosters a culture of observability across the engineering organization. Helps all teams use operational data to improve stability and performance.',
              'Designs the end-to-end observability strategy spanning internal systems, cloud infrastructure, and third-party integrations. Ensures operational data drives business decisions and SLA compliance.'
            ]
          }
        ]
      },
      {
        name: 'Software Design & Architecture',
        competencies: [
          {
            theme: 'Understanding Code',
            levels: [
              'Is able to gain context within team\'s domain with help from more senior engineers.',
              'Understands a portion of the team\'s domain, can gain sufficient context to work productively in that portion.',
              'Understands their team\'s domain at a high level and can gather sufficient context to work productively within it. Has expertise in a portion of their team\'s domain.',
              'Has expertise in their team\'s domain, including the breadth of services, how they interact, and data flows between systems. Understands adjacent domains.',
              'Has expertise in a set of related team\'s domains, including the breadth of services, how they interact, and data flows between systems.',
              'Has expertise in the organization\'s architecture, including all domains, their bounded contexts, and how they interact with each other.',
              'Has comprehensive expertise across the entire technology ecosystem, including all internal domains, external integrations, cloud platforms, and vendor systems. Understands how technology decisions map to business outcomes.'
            ]
          },
          {
            theme: 'Software Architecture',
            levels: [
              'Is aware of overall service architecture. Designs basic functions with awareness of overall architecture, avoiding duplication and interface-breaking changes.',
              'Designs functions that are aligned with the overall service architecture.',
              'Consistently designs code aligned with the overall service architecture. Utilizes abstractions and code isolation effectively.',
              'Architects services and systems using well accepted design patterns for iterative, autonomous development and future scaling. Anticipates future use cases and minimizes cost of future changes.',
              'Works across teams to foster a culture of architecture for iterative, autonomous development and future scaling. Guides several teams in anticipation of future use cases.',
              'Works across the organization to foster a culture of architecture for iterative, autonomous development and future scaling. Guides teams organization-wide.',
              'Defines the overarching technology blueprint for how all systems, third-party software, data pipelines, and infrastructure interact. Makes build-vs-buy decisions and selects vendor technologies that fit the company\'s ecosystem and long-term strategy.'
            ]
          }
        ]
      },
      {
        name: 'Security',
        competencies: [
          {
            theme: 'Security',
            levels: [
              'Understands the importance of security.',
              'Understands the importance of security. Utilizes this knowledge to ask more senior engineers for help on decisions with security implications.',
              'Approaches all engineering work with a security lens. Actively looks for security vulnerabilities both in the code and when providing peer reviews.',
              'Actively works with the security team and their own team to refine their team\'s approach to security. Fosters a security-first mindset within their own team, leads by example.',
              'Actively works with the security team and across several teams to apply the organization\'s security strategy. Fosters a security-first mindset across those teams.',
              'Actively works with the security team to set and refine organization-wide security strategy. Fosters a security-first mindset across the organization. Can recognize obscure security threats.',
              'Owns the security architecture across the entire technology estate, ensuring compliance with IEC 62443, SOC 2, and industry-specific regulations. Evaluates third-party and vendor security postures and integrates them into the organization\'s threat model.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Delivery',
    icon: '🚀',
    attributes: [
      {
        name: 'Incremental Value Delivery',
        competencies: [
          {
            theme: 'Work Breakdown',
            levels: [
              'Understands value of rightsizing tasks to enable continuous integration and incremental delivery.',
              'Before beginning work, ensures tasks are appropriately sized for CI and incremental delivery with help from teammates and manager.',
              'Reviews tasks critically and ensures they\'re appropriately sized for CI and incremental delivery.',
              'Reviews epics and projects critically and ensures they\'re appropriately broken down, prioritised, and well understood by the team.',
              'Reviews cross-team work critically and ensures it\'s appropriately broken down, prioritised, and well understood by all involved teams.',
              'Reviews organization-wide work critically and ensures it\'s appropriately broken down and prioritised across the organization.',
              'Defines delivery frameworks and governance for enterprise-wide programs spanning multiple business units. Ensures work breakdown aligns with business milestones, contractual obligations, and market timelines.'
            ]
          },
          {
            theme: 'Prioritisation & Dependencies',
            levels: [
              'Acts according to task prioritisation.',
              'Understands and acts according to task prioritisation. Notes dependencies.',
              'Ensures tasks are prioritised correctly and that dependencies are noted.',
              'Ensures dependencies are noted and well understood by the team at both task and epic level. Fosters a culture of priority setting and urgency aligned with organizational strategy.',
              'Ensures cross-team dependencies are noted and well understood by all teams and relevant stakeholders. Fosters priority setting and urgency across teams.',
              'Identifies dependencies across the organization and works with individual teams to resolve them before they become an issue. Installs preventative measures.',
              'Maps and manages dependencies across the entire technology ecosystem including external vendors, partners, and cloud providers. Drives enterprise portfolio prioritisation aligned with business strategy and market opportunities.'
            ]
          },
          {
            theme: 'Dealing with Ambiguity',
            levels: [
              'Follows established processes for handling ambiguous situations. Asks questions to clarify unclear requirements before starting work.',
              'Usually handles risk, change, and uncertainty within their personal scope effectively. Usually decides and acts responsibly without the total picture.',
              'Handles risk, change, and uncertainty within their personal scope effectively. Decides and acts responsibly without the total picture.',
              'Effectively handles risk, change, and uncertainty within their team. Decides and acts responsibly without the total picture.',
              'Effectively handles risk, change, and uncertainty across several teams. Decides and acts responsibly across teams.',
              'Effectively handles risk, change, and uncertainty across the organization. Decides and acts responsibly across the organization.',
              'Thrives in high-ambiguity environments spanning business and technology domains. Navigates complex stakeholder landscapes, regulatory uncertainty, and emerging technology risks to define clear technical direction for the enterprise.'
            ]
          }
        ]
      },
      {
        name: 'Self-Organization',
        competencies: [
          {
            theme: 'Reliability & Delivery Accountability',
            levels: [
              'Has daily conversation with the team about progress. Delivers on commitments with a sense of urgency.',
              'Commits to a realistic amount of work, ensures understanding of priority and urgency. Escalates blockers, delays, and cost ballooning daily. Clarifies expectations.',
              'Ensures commitments are realistic, understands priority and urgency, delivers accordingly. Anticipates and communicates blockers before they require escalation.',
              'Anticipates and communicates blockers, delays, and cost ballooning within their team\'s projects before escalation. Clarifies expectations with team and external stakeholders.',
              'Successfully manages cross-team commitments, progress, and roadmap to delivery. Anticipates and communicates blockers across teams before escalation.',
              'Successfully manages organization-wide commitments, progress, and roadmap to delivery. Ensures expectations across the organization and external stakeholders are clarified.',
              'Accountable for delivery of enterprise-wide technology initiatives. Manages relationships with executive stakeholders, vendors, and partners to ensure alignment between technical delivery and business outcomes.'
            ]
          },
          {
            theme: 'Economic Thinking',
            levels: [
              'Understands the importance of weighing cost and value in decision making. Asks senior engineers for help applying this thinking.',
              'Weighs cost and value to take the most economic action with help from senior engineers. Sometimes makes suggestions to teammates.',
              'Weighs cost and value to take the most economic action. Uses this thinking in own work and to make suggestions to teammates.',
              'Weighs cost and value to take the most economic action. Fosters a culture within their team where people apply economic thinking to make timely decisions.',
              'Weighs cost and value to take the most economic action. Fosters a culture across several teams where people apply economic thinking.',
              'Weighs cost and value to take the most economic action. Fosters a culture within the organization where people apply economic thinking.',
              'Drives technology investment decisions at the executive level. Conducts total cost of ownership analyses, evaluates build-vs-buy trade-offs, and ensures technology spending is strategically aligned with revenue goals and market positioning.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Feedback, Communication & Collaboration',
    icon: '💬',
    attributes: [
      {
        name: 'Feedback',
        competencies: [
          {
            theme: 'Delivering Feedback',
            levels: [
              'Understands how to deliver praise and constructive feedback in a useful manner.',
              'Delivers praise and constructive feedback to their team, teammates, and manager in a useful manner.',
              'Delivers praise and constructive feedback to their team, teammates, and manager. Delivers feedback to team\'s business stakeholders when opportunities arise.',
              'Fosters a culture of delivering praise and constructive feedback within their team and team\'s respective business stakeholders. Actively demonstrates these behaviours.',
              'Fosters a culture of delivering praise and constructive feedback across several teams and their respective business stakeholders.',
              'Fosters a culture of delivering praise and constructive feedback across the organization. Actively demonstrates these behaviours.',
              'Provides strategic feedback to executive leadership, board members, and external partners on technology direction. Champions a culture of continuous improvement and candid discourse across the entire business.'
            ]
          },
          {
            theme: 'Seeking & Receiving Feedback',
            levels: [
              'Actively seeks out feedback from teammates and manager, and uses feedback as a tool for growth.',
              'Actively seeks out feedback from teammates, manager, and peers. Reflects on feedback received and applies it to improve their work and professional growth.',
              'Consistently seeks feedback from teammates, manager, and business stakeholders. Uses feedback systematically as a tool for personal and technical growth. Encourages peers to do the same.',
              'Works within their team and with its business stakeholders to foster a culture of seeking out feedback and using it as a tool for growth.',
              'Works across several teams and with their business stakeholders to foster a culture of seeking out feedback as a tool for growth.',
              'Works across the organization to foster a culture of seeking out feedback and using it as a tool for growth.',
              'Proactively solicits feedback from customers, partners, vendors, and executive stakeholders to inform technology strategy. Models vulnerability and continuous learning at the most senior level.'
            ]
          }
        ]
      },
      {
        name: 'Communication',
        competencies: [
          {
            theme: 'Effective Communication',
            levels: [
              'Communicates effectively, clearly, concisely and in an audience-oriented way, in written and verbal form. Actively listens to others. Pays attention to nonverbal communication.',
              'Usually communicates effectively, clearly, concisely in both technical and non-technical subjects to teammates. Actively listens. Pays attention to nonverbal communication.',
              'Communicates effectively, clearly, concisely in both technical and non-technical subjects in an audience-oriented way. Actively listens.',
              'Is able to communicate effectively with a diverse team. Fosters a culture of clear, concise, effective, audience-oriented communication on their team.',
              'Is able to communicate effectively with a diverse set of teams. Fosters a culture of clear, concise, effective communication across several teams.',
              'Is able to communicate effectively across the company. Fosters a culture of clear, concise, effective communication across the company.',
              'Exceptional communicator across all audiences — from engineering teams to C-suite executives to external clients. Pitches architectures to executives, negotiates with product managers, and translates complex business goals into concrete technical plans.'
            ]
          },
          {
            theme: 'Knowledge Sharing',
            levels: [
              'Understands their area of work and shares knowledge frequently with teammates.',
              'Understands their work domain, shares knowledge frequently with teammates and contributes to team\'s documentation. Watches for opportunities to share knowledge.',
              'Understands their team\'s domain, shares knowledge frequently and contributes to team\'s documentation. Encourages others to do the same.',
              'Fosters a culture of documentation and knowledge sharing within their team and with their team\'s business stakeholders.',
              'Fosters a culture of documentation and knowledge sharing across several teams and their respective business stakeholders.',
              'Fosters a culture of documentation and knowledge sharing across the organization.',
              'Represents the organization\'s technical vision externally through thought leadership, conference talks, publications, and industry group participation. Builds institutional knowledge systems that persist beyond any individual.'
            ]
          }
        ]
      },
      {
        name: 'Collaboration',
        competencies: [
          {
            theme: 'Teamwork',
            levels: [
              'Helps teammates when requested. Gives or shares credit where due.',
              'When requested, helps teammates overcome obstacles, resolve blockers, and complete work tasks. Gives or shares credit where due. Provides on-call support as determined by Engineering Management.',
              'Sometimes helps teammates overcome obstacles, resolve blockers, and complete work tasks. Gives credit where due. Provides on-call support.',
              'Consistently helps teammates overcome obstacles, resolve blockers, and complete work tasks. Gives credit where due. Provides on-call support.',
              'Consistently works across teams to help them resolve blockers and complete work tasks. Ensures credit is shared. Provides on-call support.',
              'Consistently works across the organization to enable teams to support each other. Ensures credit is shared. Provides on-call support.',
              'Builds bridges between engineering, product, business, and external partners. Creates the collaborative frameworks and governance structures that enable the entire technology organization to operate cohesively.'
            ]
          },
          {
            theme: 'Relationship Building',
            levels: [
              'Works to build strong relationships with teammates and manager.',
              'Works to build strong relationships with teammates, manager, and product counterpart.',
              'Works to build strong relationships with teammates, manager, and teams\' relevant business stakeholders.',
              'Works to build and improve strong relationships with teammates, manager, business stakeholders, and senior engineers across the organization. Leverages relationships for better planning.',
              'Works to build and improve strong relationships with engineers and managers across the organization and relevant business stakeholders. Leverages relationships for positioning teams.',
              'Works to build and improve strong relationships across the organization. Leverages those relationships to better plan for and position the engineering organization.',
              'Builds and maintains strategic relationships with external technology partners, vendors, industry peers, and executive stakeholders. Leverages these relationships to inform technology strategy and create competitive advantage.'
            ]
          },
          {
            theme: 'Handling Disagreement',
            levels: [
              'Openly shares opinions and contributes to discussions respectfully. Works with teammates to resolve disagreement in a healthy manner. Open to changing perspective based on others\' input.',
              'Openly shares opinions and contributes respectfully. Approaches disagreement non-defensively with inquisitiveness. Uses contradictory opinions as a basis for constructive conversations. Open to changing perspective.',
              'Encourages teammates to openly share opinions and contribute respectfully. Approaches disagreement non-defensively. Uses contradictory opinions for constructive conversations.',
              'Fosters a culture within their team where people are encouraged to share opinions respectfully, approach disagreement non-defensively, and use contradictory opinions constructively.',
              'Fosters a culture across several teams where people share opinions respectfully and approach disagreement non-defensively. Works through surface-level disagreements to integrate concerns.',
              'Fosters a culture across the organization where people share opinions respectfully and approach disagreement constructively. Integrates disagreeing perspectives from the whole company.',
              'Navigates high-stakes disagreements between business and technology leadership with diplomacy. Resolves conflicts between competing architectural visions, vendor strategies, and business priorities while maintaining organizational trust.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Leadership',
    icon: '👑',
    attributes: [
      {
        name: 'Decision Making',
        competencies: [
          {
            theme: 'Decision Making',
            levels: [
              'Understands the impact of biases on decision making. Understands accountability.',
              'Strives to be objective and reflects on their own biases when making decisions. Holds themselves accountable for decisions and outcomes.',
              'Strives to be objective and reflects on their own biases when making decisions. Holds themselves accountable for decisions and outcomes. Helps teammates recognize biases in their decision-making processes.',
              'Takes ownership of decisions made in their team by helping teammates make clear decisions aligned with organizational goals. Raises awareness for how biases impact decisions. Ensures accountability is practiced within their team.',
              'Takes ownership of decisions made across teams. Helps them make clear decisions aligned with organizational goals. Ensures accountability is practiced throughout those teams.',
              'Takes ownership of decisions made in the engineering organization. Helps members make clear decisions. Ensures accountability is practiced throughout the organization.',
              'Makes high-impact, irreversible technology decisions that affect the entire business. Applies structured decision frameworks (DACI, RFC) at the enterprise level. Accountable for technology choices that impact revenue, compliance, and market position.'
            ]
          }
        ]
      },
      {
        name: 'Driving Alignment',
        competencies: [
          {
            theme: 'Driving Alignment',
            levels: [
              'Contributes to conversations based on organizational strategy and principles with teammates when appropriate. Strongly oriented towards goals.',
              'Has conversations based on organizational strategy and principles with teammates when appropriate. Strongly oriented towards goals and works towards their team\'s goals.',
              'Has conversations based on organizational strategy and principles with teammates to ensure team alignment. Strongly oriented towards goals and ensures team is continuously working towards shared goals.',
              'Fosters a culture within their team of having conversations based on organizational strategy and principles to create alignment. Ensures team is continuously working towards their goals.',
              'Fosters a culture across several teams of having conversations based on organizational strategy and principles to create alignment. Ensures several teams are continuously working towards their goals.',
              'Fosters a culture across the organization of having conversations based on organizational strategy and principles. Ensures goals are understood and continuously worked towards across the organization.',
              'Aligns technology strategy with business strategy at the executive level. Ensures all technology investments, architectural decisions, and team structures serve the company\'s long-term competitive position and market goals.'
            ]
          }
        ]
      },
      {
        name: 'Process Thinking',
        competencies: [
          {
            theme: 'Process Thinking',
            levels: [
              'Understands their team\'s practices and processes.',
              'Sometimes thinks about team practices and processes and discusses improvements with team.',
              'Regularly thinks about team practices and processes and discusses improvements with team.',
              'Thinks about team practices and processes and regularly discusses improvements. Sometimes collaborates with others to improve organizational practices and processes.',
              'Thinks about practices and processes affecting several teams, discusses improvements with appropriate parties, and drives implementation. Usually collaborates to improve organizational practices.',
              'Takes ownership and responsibility for organizational practices and processes and their continuous improvement.',
              'Defines and governs enterprise-wide engineering processes, including architecture review boards, technology radar, and vendor evaluation frameworks. Ensures processes scale with organizational growth and comply with industry standards.'
            ]
          }
        ]
      },
      {
        name: 'Facilitation',
        competencies: [
          {
            theme: 'Facilitation',
            levels: [
              'Participates constructively in team discussions. Listens actively and contributes ideas when appropriate. Supports an inclusive meeting environment.',
              'Actively contributes to team discussions and helps keep conversations focused on goals. Occasionally helps facilitate smaller working sessions or stand-ups.',
              'Facilitates discussions within their team, ensuring everyone has an opportunity to share their opinion and be heard, and that discussion outcomes tie to stated goals. Encourages quiet participants.',
              'Facilitates discussions within and across their team and stakeholders. Ensures that everyone has an opportunity to share their opinion, that outcomes align with strategic goals, and that decisions are clearly documented.',
              'Facilitates discussions across teams, ensuring everyone has an opportunity to share their opinion. Ensures relevant parties are included. Guides discussions toward decisions, clarifies and gets buy-in.',
              'Facilitates organization-wide discussions, ensuring everyone has an opportunity to share their opinion. Encourages quiet participants and ensures no one person dominates the conversation.',
              'Facilitates executive-level and cross-functional discussions involving business, product, and technology leadership. Drives architectural decision records (ADRs) and ensures stakeholder alignment on enterprise-wide technology direction.'
            ]
          }
        ]
      },
      {
        name: 'Mentoring',
        competencies: [
          {
            theme: 'Mentoring',
            levels: [
              'Seeks out mentorship to grow their own experience.',
              'Seeks out mentorship to grow their own experience. Sometimes mentors teammates in an open, respectful, flexible, empathetic manner.',
              'Mentors teammates in an open, respectful, flexible, empathetic manner. Seeks out mentoring opportunities specifically to create team redundancy and backfill ability.',
              'Mentors teammates in an open, respectful, flexible, empathetic manner. Seeks mentoring opportunities for team redundancy and backfill. Mentors members of other teams as needed.',
              'Mentors across teams in an open, respectful, flexible, empathetic manner. Fosters a culture of mentoring across teams by seeking out mentoring opportunities for themselves and others.',
              'Mentors across the organization in an open, respectful, flexible, empathetic manner. Fosters an organizational culture of mentoring by seeking out mentoring opportunities for themselves and others.',
              'Mentors senior technical leaders and emerging architects. Establishes mentoring programs and career development frameworks that build the organization\'s long-term technical leadership pipeline.'
            ]
          }
        ]
      }
    ]
  },
  {
    domain: 'Strategic Impact',
    icon: '🎯',
    attributes: [
      {
        name: 'Business Acumen & Strategy',
        competencies: [
          {
            theme: 'Business Acumen',
            levels: [
              'Has a basic understanding of their team\'s domain and CI/CD marketplace.',
              'Has a basic understanding of their team\'s domain, and how it contributes to overall business strategy.',
              'Has a thorough understanding of their team\'s domain, and how it contributes to overall business strategy. Basic understanding of adjacent teams\' business domains.',
              'Has a thorough understanding of their team\'s domain, strategy, and how it maps to overall market trends. Thorough understanding of adjacent teams\' strategies.',
              'Has a thorough understanding of several team\'s domains, and how they contribute to the overall business strategy.',
              'Has a thorough understanding of the entire business, including individual domains, and how they contribute to the overall business strategy.',
              'Expert-level understanding of the business, its competitive landscape, market dynamics, and revenue drivers. Translates complex business goals (e.g., scaling to millions of users, reducing infrastructure costs) into concrete technical architectures.'
            ]
          },
          {
            theme: 'Strategic Work',
            levels: [
              'Is developing an understanding of their team\'s domain and how it relates to the product. Asks questions to learn about business context.',
              'Understands the organization\'s engineering strategy.',
              'Understands the organization\'s engineering strategy. Usually involved in discussions about the implications for their team.',
              'Collaborates and decides on their team\'s engineering work based on organization\'s engineering strategy, with teammates and senior engineers. Sometimes involved in work on organizational engineering strategy.',
              'Usually involved in strategic organizational decisions and plans. Leads cross-team strategic efforts, influencing decisions to achieve cross-team alignment on major goals.',
              'Leads strategic organizational decisions and plans. Consistently works at a strategic level, influencing decisions to achieve organizational alignment on major goals.',
              'Defines and owns the multi-year technology roadmap. Partners with C-suite to ensure technology strategy enables business strategy. Evaluates emerging technologies, industry trends, and competitive threats to maintain strategic advantage.'
            ]
          },
          {
            theme: 'Product Thinking',
            levels: [
              'Understands basic utility of the product.',
              'Understands product area of focus, how it fits into the overall business, and sometimes makes improvement suggestions.',
              'Thoroughly understands the business model in relation to their current project focus area. Sometimes participates in roadmap feedback. Looks for opportunities to simplify project & technical design.',
              'Evaluates and creates new product features in collaboration with the product team. Regularly participates in roadmap creation and feedback. Simplifies product and technical design through proactive conversations.',
              'Recognizes product opportunities and differentiators in relation to the competition. Often helps refine roadmaps across teams based on technical strategy & constraints. Helps define & create new product abilities.',
              'Actively seeks to create or redefine roadmaps across the organization with product & business counterparts.',
              'Shapes product strategy through technology innovation. Identifies opportunities where new architectural patterns, platforms, or integrations can create entirely new product capabilities or market opportunities. Drives technology-led business transformation.'
            ]
          }
        ]
      }
    ]
  }
];
