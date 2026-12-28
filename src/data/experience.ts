import type { EducationEntry, ExperienceEntry } from '@/types'

export const experience: ExperienceEntry[] = [
  {
    id: 'rdc-concrete',
    role: 'Software Developer (Graduate Engineer Trainee)',
    company: 'RDC Concrete', location: 'Thane, Maharashtra', start: 'Oct 2025', end: 'Present',
    summary: 'Build role-based internal web applications and automation in Python, React and Node.js on MySQL, integrated with Oracle EBS and ManageEngine, with SQL and PL/SQL for reporting, reconciliation and data quality.',
    highlights: [
      'Built 12 business web applications in FastAPI, Flask, React and Node.js on MySQL, integrated with Oracle EBS and ManageEngine; the Daily Volume Tracker covers 140+ concrete plants.',
      'Replaced a paid signing tool costing ₹20k+ per user with an in-house PKCS#11 digital signature application, used across the organisation.',
      'Cut manual invoice handling by about 80% with a Python OCR stamping tool, recognised by the CFO.',
      'Automated finance workflows, removing about an hour of daily AP reporting and cutting a 2 to 3 day balance confirmation and payment reminder cycle to minutes.',
      'Built an Oracle EBS sales order ageing pipeline that refreshes every 3 hours and checks its own delivery within 24 hours, with SQL and PL/SQL validation of GST invoices and HSN codes.',
      'Turned about 60,000 ManageEngine service requests into technician turnaround, reassignment and first-reply analytics in a React and Node.js dashboard.',
    ],
    selectedProjects: [
      {
        title: 'Ultrafine Sales Orders',
        detail: 'FastAPI sales-order approval workflow with roles, email notifications, a Tally queue and a pytest suite.',
        href: 'https://github.com/jarjishSiddibapa/rdc-ultrafine-tally-so-integration',
      },
      {
        title: 'Daily Volume Tracker',
        detail: 'Plant-level production, targets, variance analysis and Excel reporting for 140+ locations.',
        href: 'https://github.com/jarjishSiddibapa/rdc-daily-volume-tracker',
      },
      {
        title: 'SO Ageing Pipeline',
        detail: 'Three-hour ERP refreshes with customer-level reconciliation and delivery acknowledgement checks.',
        href: 'https://github.com/jarjishSiddibapa/rdc-so-ageing-data-push',
      },
      {
        title: 'Accounts Suite',
        detail: 'Finance reporting, data-quality checks, mappings and reconciliation workflows in one workspace.',
        href: 'https://github.com/jarjishSiddibapa/rdc-accounts-suite',
      },
      {
        title: 'ManageEngine Analytics',
        detail: 'React and Express dashboards on technician turnaround and SR handling, with scheduled syncs and Excel reports.',
        href: 'https://github.com/jarjishSiddibapa/rdc-manageengine-analytics',
      },
      {
        title: 'Digitization Review',
        detail: 'Service-request and digitization tracker with ManageEngine sync, Excel bulk updates and an audit history.',
        href: 'https://github.com/jarjishSiddibapa/rdc-erp-meeting-tracker',
      },
      {
        title: 'PDC Manager',
        detail: 'Post-dated cheque workflow from collection to clearance, with Oracle ERP sync and an Excel report builder.',
        href: 'https://github.com/jarjishSiddibapa/rdc-pdc-project',
      },
      {
        title: 'Onboarding Portal',
        detail: 'Approval workflow for new hires with attendance-system push and a staffing-norms gate.',
        href: 'https://github.com/jarjishSiddibapa/rdc_onboarding',
      },
      {
        title: 'Digital Signatures',
        detail: 'Hardware-token PDF signing and batch automation built as an in-house desktop application.',
        href: 'https://github.com/jarjishSiddibapa/rdc-digital-signatures',
      },
    ],
    stack: ['Python', 'FastAPI', 'Flask', 'React', 'Node.js', 'MySQL', 'REST APIs', 'SQL', 'PL/SQL', 'Oracle EBS R12.2.10'],
  },
  {
    id: 'aurionpro', role: 'Software Engineer Trainee', company: 'AurionPro',
    location: 'Navi Mumbai, India', start: 'Jun 2025', end: 'Oct 2025',
    summary: 'Gained enterprise application experience with relational data, REST APIs and debugging.',
    highlights: [
      'Built a bank management back end in Java 17 and Spring Boot with REST APIs, role-based Spring Security, PostgreSQL and JUnit/Mockito tests.',
      'Queried and validated PostgreSQL and MySQL data, integrated REST APIs and helped debug production defects.',
    ],
    stack: ['PostgreSQL', 'MySQL', 'REST APIs', 'Git', 'Java', 'Spring Boot'],
  },
]

export const education: EducationEntry[] = [
  {
    id: 'apsit',
    school: 'A.P. Shah Institute of Technology',
    degree: 'B.E. in Computer Science Engineering, Honors in AI/ML',
    start: '2022',
    end: '2025',
    detail: 'CGPA: 9.54 / 10',
  },
  {
    id: 'muchhala',
    school: 'Muchhala Polytechnic',
    degree: 'Diploma in Computer Science Engineering',
    start: '2019',
    end: '2022',
    detail: '92.63%',
  },
]
