/* pcl. One prototype — seed data.
 * KPI 1 and the KPI Form fields come from the real screens and template. Everything else (names, figures,
 * evidence, check-ins, needs) is example data for the prototype and should be swapped for real records. */
window.SEED = {
  today: '2026-12-03',
  phase: 'monitoring', // monitoring → review (Phase 3 appraisal and Phase 4 development plan run together)
  cycle: { name: 'H2 2026', start: '2026-07-01', end: '2026-12-31' },

  // Monitoring rules are settings, not code (PRD Phase 2, section 5). People Operations can change them.
  settings: { onTrack: 90, attention: 70, staleDays: 30, checkinFrequency: 'Monthly', snapshotFrequency: 'Quarterly', hrReturnLimit: 3 },

  people: {
    e1:  { id: 'e1',  name: 'Funke Ajayi',     grade: 'Senior Associate', pillar: 'Client Market Engine', practiceArea: 'Public Sector', manager: 'm1' },
    e2:  { id: 'e2',  name: 'Chinonso Eze',    grade: 'Associate',        pillar: 'Client Market Engine', practiceArea: 'Public Sector', manager: 'm1' },
    e3:  { id: 'e3',  name: 'Ibrahim Musa',    grade: 'Analyst',          pillar: 'Client Market Engine', practiceArea: 'Public Sector', manager: 'm1' },
    e4:  { id: 'e4',  name: 'Amaka Obi',       grade: 'Associate',        pillar: 'Client Market Engine', practiceArea: 'Public Sector', manager: 'm1' },
    e5:  { id: 'e5',  name: 'Tunde Bello',     grade: 'Manager',          pillar: 'Data, Digital & Platforms Engine', practiceArea: 'Platforms, Products & IP Development', manager: 'x1' },
    e6:  { id: 'e6',  name: 'Segun Afolabi',   grade: 'Associate',        pillar: 'Data, Digital & Platforms Engine', practiceArea: 'Data, Analytics & Intelligence Systems', manager: 'x1' },
    e7:  { id: 'e7',  name: 'Halima Yusuf',    grade: 'Senior Associate', pillar: 'Strategy & Transformation', practiceArea: 'Strategy', manager: 'x2' },
    m1:  { id: 'm1',  name: 'Tari Benson',     grade: 'Senior Manager',   pillar: 'Client Market Engine', role: 'Line manager' },
    pl1: { id: 'pl1', name: 'Adaeze Nwosu',    grade: 'Director',         pillar: 'Client Market Engine', role: 'Pillar Lead' },
    pl2: { id: 'pl2', name: 'Yemi Coker',      grade: 'Director',         pillar: 'Data, Digital & Platforms Engine', role: 'Pillar Lead' },
    pl3: { id: 'pl3', name: 'Ifeoma Dike',     grade: 'Director',         pillar: 'Strategy & Transformation', role: 'Pillar Lead' },
    hr1: { id: 'hr1', name: 'Kemi Adeyemi',    grade: 'Manager',          pillar: 'People Operations', role: 'People Operations' },
    x1:  { id: 'x1',  name: 'Bola Martins',    grade: 'Senior Manager',   pillar: 'Data, Digital & Platforms Engine', role: 'Line manager' },
    x2:  { id: 'x2',  name: 'Emeka Okafor',    grade: 'Senior Manager',   pillar: 'Strategy & Transformation', role: 'Line manager' },
  },

  // Funke's approved, Active plan (Phase 1 output). Fields follow the KPI Form template, plus what Monitoring needs:
  // how progress is measured (kind), the number to compare against, and where the data comes from.
  goals: [
    { id: 'k1', owner: 'e1', target: 'Achieve monthly sales of ₦50,000,000', description: 'Meet monthly targets', weight: 25,
      measurement: 'Monthly sales report from the CRM', keyActions: ['Weekly pipeline review', 'Two new public sector leads a month'], timeline: 'Monthly',
      kind: 'rate', unit: 'naira', targetValue: 50000000, source: 'CRM', sourceRefreshed: '2026-12-02',
      updates: [
        { id: 'u1', date: '2026-07-31', by: 'e1', value: 46000000, blocker: '', next: 'Chase the FCT proposal.' },
        { id: 'u2', date: '2026-08-31', by: 'e1', value: 41000000, blocker: '', next: 'Close the September renewal.' },
        { id: 'u3', date: '2026-09-30', by: 'e1', value: 38000000, blocker: 'Waiting on a budget release.', next: 'Meet the procurement lead.' },
        { id: 'u4', date: '2026-10-31', by: 'e1', value: 33000000, blocker: 'No access to the Ministry of Finance procurement lead.', next: 'Ask Tari for an introduction.' },
      ],
      evidence: [
        { id: 'v1', title: 'CRM pipeline report, October', kind: 'system', source: 'CRM', addedBy: 'system', date: '2026-11-01', status: 'Accepted' },
        { id: 'v2', title: 'Ministry of Finance proposal.pdf', kind: 'file', source: 'Upload', addedBy: 'e1', date: '2026-11-10', status: 'Clarification requested',
          question: 'Is this signed by the client or still in draft?', response: '' },
      ] },
    { id: 'k2', owner: 'e1', target: 'Maintain a client satisfaction score of 85%', description: 'Keep key accounts satisfied and renewing', weight: 40,
      measurement: 'Quarterly client satisfaction survey', keyActions: [], timeline: 'Quarterly',
      kind: 'rate', unit: 'percent', targetValue: 85, source: 'Client survey',
      updates: [
        { id: 'u5', date: '2026-09-30', by: 'e1', value: 86, blocker: '', next: 'Follow up the two neutral scores.' },
        { id: 'u6', date: '2026-11-20', by: 'e1', value: 88, blocker: '', next: 'Q4 survey goes out on 8 December.' },
      ],
      evidence: [
        { id: 'v3', title: 'Q3 client satisfaction results.xlsx', kind: 'file', source: 'Upload', addedBy: 'e1', date: '2026-10-02', status: 'Accepted' },
        { id: 'v4', title: 'Thank-you email from FCT', kind: 'link', source: 'Outlook', addedBy: 'e1', date: '2026-11-21', status: 'Pending review' },
      ] },
    { id: 'k3', owner: 'e1', target: 'Deliver 4 product releases each quarter', description: 'Ship planned releases on schedule', weight: 35,
      measurement: 'Release log signed off by the product owner', keyActions: ['Agree release scope at the start of each quarter'], timeline: 'Quarterly',
      kind: 'cumulative', unit: 'count', targetValue: 4, periodStart: '2026-10-01', periodEnd: '2026-12-31', source: 'Release log',
      updates: [
        { id: 'u7', date: '2026-09-30', by: 'e1', value: 4, blocker: '', next: 'Agree Q4 scope.', period: 'Q3' },
        { id: 'u8', date: '2026-11-20', by: 'e1', value: 2, blocker: 'R3.4 waits on client test data.', next: 'Ship R3.4 by 12 December.' },
      ],
      evidence: [
        { id: 'v5', title: 'Release log, R3.2', kind: 'link', source: 'Jira', addedBy: 'e1', date: '2026-10-28', status: 'Accepted' },
        { id: 'v6', title: 'Release log, R3.3', kind: 'link', source: 'Jira', addedBy: 'e1', date: '2026-11-20', status: 'Pending review' },
      ] },
  ],

  checkins: [
    { id: 'c1', emp: 'e1', planned: '2026-07-15', completed: '2026-07-15', status: 'Completed', ack: '2026-07-16', well: 'Two renewals closed in the first month.', risk: '', support: '', empComment: '', mgrComment: 'Good start.' },
    { id: 'c2', emp: 'e1', planned: '2026-08-14', completed: '2026-08-14', status: 'Completed', ack: '2026-08-15', well: 'FCT workshops went well.', risk: 'One renewal slipped.', support: '', empComment: '', mgrComment: '' },
    { id: 'c3', emp: 'e1', planned: '2026-09-15', completed: '2026-09-17', status: 'Completed', ack: '2026-09-18', well: 'Q3 releases all shipped.', risk: 'Sales trending down.', support: 'Pipeline review with Tari.', empComment: '', mgrComment: '' },
    { id: 'c4', emp: 'e1', planned: '2026-10-15', completed: '2026-10-15', status: 'Completed', ack: '2026-10-16', well: 'Client satisfaction at 86%.', risk: 'Ministry deal delayed by budget.', support: '', empComment: '', mgrComment: 'Agree Q4 release scope this week.' },
    { id: 'c5', emp: 'e1', planned: '2026-11-14', completed: '2026-11-14', status: 'Awaiting acknowledgement', ack: '',
      well: 'Client pulse up to 88%. R3.2 and R3.3 shipped.', risk: 'Sales at 66% of target: two public sector deals moved to Q1.',
      support: 'An introduction to the Ministry of Finance procurement lead.', empComment: '', mgrComment: 'Focus on the pipeline for Q1 and keep releases on track.' },
    { id: 'c6', emp: 'e1', planned: '2026-12-11', completed: '', status: 'Planned', ack: '', well: '', risk: '', support: '', empComment: '', mgrComment: '' },
  ],

  actions: [
    { id: 'a1', emp: 'e1', checkin: 'c5', text: 'Introduce Funke to the Ministry of Finance procurement lead', owner: 'm1', due: '2026-11-28', status: 'Open' },
    { id: 'a2', emp: 'e1', checkin: 'c5', text: 'Complete the CRM forecasting refresher', owner: 'e1', due: '2026-12-20', status: 'In progress' },
    { id: 'a3', emp: 'e1', checkin: 'c4', text: 'Agree Q4 release scope with the product owner', owner: 'e1', due: '2026-10-10', status: 'Completed' },
  ],

  // Only an authorised project lead on an eligible assignment can give feedback. The employee can respond; the original stays.
  feedback: [
    { id: 'f1', emp: 'e1', project: 'FCT Digital Services', lead: 'Olu Bakare', date: '2026-11-14', status: 'Submitted',
      text: 'Funke ran the stakeholder workshops well and kept the client close. Weekly status reports were sometimes late.', response: '' },
    { id: 'f2', emp: 'e1', project: 'Lagos State e-Procurement', lead: 'Bisi Adeleke', date: '', status: 'Outstanding', due: '2026-12-05', text: '', response: '' },
  ],

  // Locked snapshots. Later updates never rewrite them.
  snapshots: [
    { id: 's1', emp: 'e1', label: 'Q3 snapshot', date: '2026-09-30', goals: [
        { id: 'k1', latest: '₦38.0m', pct: 76, status: 'Needs Attention' },
        { id: 'k2', latest: '86%', pct: 101, status: 'On Track' },
        { id: 'k3', latest: '4 of 4', pct: 100, status: 'On Track' }],
      evidence: 4, openActions: 1, checkins: 3 },
  ],

  // Summary-level monitoring for everyone else (the prototype only goes deep on Funke).
  teamSummary: {
    e2: { on: 3, attention: 1, off: 0, nym: 0, lastUpdate: '2026-11-28', lastCheckin: '2026-11-12', nextCheckin: '2026-12-09', missedCheckin: false, openActions: 1, overdueActions: 0, pendingEvidence: 1 },
    e3: { on: 1, attention: 1, off: 1, nym: 0, lastUpdate: '2026-10-20', lastCheckin: '2026-10-13', nextCheckin: '2026-12-08', missedCheckin: true, openActions: 2, overdueActions: 1, pendingEvidence: 0 },
    e4: { on: 2, attention: 0, off: 0, nym: 1, lastUpdate: '2026-12-01', lastCheckin: '2026-11-18', nextCheckin: '2026-12-16', missedCheckin: false, openActions: 0, overdueActions: 0, pendingEvidence: 0 },
    e5: { on: 3, attention: 0, off: 0, nym: 1, lastUpdate: '2026-11-30', lastCheckin: '2026-11-20', nextCheckin: '2026-12-18', missedCheckin: false, openActions: 1, overdueActions: 0, pendingEvidence: 0 },
    e6: { on: 1, attention: 2, off: 0, nym: 0, lastUpdate: '2026-10-29', lastCheckin: '2026-10-30', nextCheckin: '2026-12-04', missedCheckin: true, openActions: 1, overdueActions: 1, pendingEvidence: 2 },
    e7: { on: 4, attention: 0, off: 0, nym: 0, lastUpdate: '2026-11-27', lastCheckin: '2026-11-25', nextCheckin: '2026-12-15', missedCheckin: false, openActions: 0, overdueActions: 0, pendingEvidence: 0 },
  },

  // Phase 3. Funke's appraisal is live; the others show where they are.
  appraisals: {
    e1: { stage: 'self', reviews: {} },
    e2: { stage: 'lineManager', score: null },
    e3: { stage: 'self', score: null },
    e4: { stage: 'lineManager', score: null },
    e5: { stage: 'pillarLead', score: 3.8 },
    e6: { stage: 'lineManager', score: null },
    e7: { stage: 'complete', score: 4.2 },
  },

  // Phase 4. Status: Draft → With Pillar Lead → (Needs Changes) → With HR → Documented.
  idp: {
    e1: { status: 'Draft', needs: [], history: [], hrReturns: 0 },
    e2: { status: 'With Pillar Lead', submitted: '2026-12-02', hrReturns: 0, needs: [
        { id: 'n1', type: 'Developmental', title: 'Advanced Excel and financial modelling', description: 'Pricing models still need an analyst to check them.', cadence: 'Monthly',
          function: 'Finance', expected: 'Builds client pricing models without analyst support', intervention: 'Training', measure: 'Certificate, then one client model reviewed by the line manager' },
        { id: 'n2', type: 'Support', title: 'Second monitor', description: 'Model reviews are slow on a single laptop screen.', cadence: 'Weekly' }],
      history: [{ at: '2026-12-02', by: 'm1', what: 'Submitted to the Pillar Lead' }] },
    e3: { status: 'Needs Changes', submitted: '2026-11-28', hrReturns: 0, plNote: 'Be specific about the coaching goal and how we will measure it.', needs: [
        { id: 'n3', type: 'Developmental', title: 'Presentation skills', description: 'Needs more confidence in client meetings.', cadence: 'Fortnightly',
          function: 'Client delivery', expected: 'Better presentations', intervention: 'Coaching', measure: 'Feedback' }],
      history: [{ at: '2026-11-28', by: 'm1', what: 'Submitted to the Pillar Lead' }, { at: '2026-12-01', by: 'pl1', what: 'Sent back: Be specific about the coaching goal and how we will measure it.' }] },
    e4: { status: 'Draft', needs: [], history: [], hrReturns: 0 },
    e5: { status: 'With HR', submitted: '2026-11-21', hrReturns: 0, needs: [
        { id: 'n4', type: 'Developmental', title: 'AWS Solutions Architect Associate', description: 'Leads the platform build for two clients.', cadence: 'Monthly',
          function: 'Platforms', expected: 'Designs client cloud estates without external architects', intervention: 'Certification', measure: 'Passes the certification exam by Q2 2027' }],
      history: [{ at: '2026-11-21', by: 'x1', what: 'Submitted to the Pillar Lead' }, { at: '2026-11-24', by: 'pl2', what: 'Approved and sent to HR' }] },
    e6: { status: 'With HR', submitted: '2026-11-25', hrReturns: 0, needs: [
        { id: 'n5', type: 'Support', title: 'Lighter client load during certification study', description: 'Two client projects at once through January.', cadence: 'Fortnightly' }],
      history: [{ at: '2026-11-25', by: 'x1', what: 'Submitted to the Pillar Lead' }, { at: '2026-11-27', by: 'pl2', what: 'Approved and sent to HR' }] },
    e7: { status: 'Documented', submitted: '2026-11-10', documented: '2026-11-19', hrReturns: 0, needs: [
        { id: 'n6', type: 'Developmental', title: 'Mentoring from a transformation partner', description: 'Moving into engagement management next year.', cadence: 'Quarterly',
          function: 'Engagement management', expected: 'Runs a mid-size transformation engagement end to end', intervention: 'Mentoring', measure: 'Engagement review at the end of H1 2027' }],
      history: [{ at: '2026-11-10', by: 'x2', what: 'Submitted to the Pillar Lead' }, { at: '2026-11-12', by: 'pl3', what: 'Approved and sent to HR' }, { at: '2026-11-19', by: 'hr1', what: 'Documented for planning' }] },
  },

  // Phase 4 needs from documented plans. HR sets each need's duration; the line manager, then the Pillar Lead, approve it.
  // The clock and the review ticks start when the Pillar Lead approves.
  // Stages: Duration to set → Duration with line manager → Duration with Pillar Lead → In progress
  //   → With line manager (1-month observation) → With Pillar Lead → With HR → Closed out | HR follow-up.
  // Extensions: line manager requests → Pillar Lead approves → HR extends.
  tracked: [
    { id: 't1', emp: 'e1', plan: 'H1 2026', type: 'Developmental', title: 'Advanced Excel and financial modelling', description: 'Pricing models needed an analyst to check them.',
      function: 'Finance', expected: 'Builds client pricing models without analyst support', intervention: 'Training', measure: 'Certificate, then one client model reviewed by the line manager',
      duration: 6, cadence: 'Monthly', start: '2026-06-01', stage: 'In progress',
      reviews: [{ p: 0, date: '2026-06-26' }, { p: 1, date: '2026-07-24' }, { p: 2, date: '2026-08-28' }, { p: 3, date: '2026-09-25' }, { p: 4, date: '2026-10-30' }, { p: 5, date: '2026-11-27' }] },
    { id: 't2', emp: 'e1', plan: 'H1 2026', type: 'Developmental', title: 'Stakeholder management coaching', description: 'Senior client stakeholders were escalating past her.',
      function: 'Client delivery', expected: 'Handles director-level client conversations without escalation', intervention: 'Coaching', measure: 'No escalations past Funke for two quarters',
      duration: 12, cadence: 'Quarterly', start: '2026-03-02', stage: 'In progress',
      reviews: [{ p: 0, date: '2026-04-10' }, { p: 1, date: '2026-07-03' }, { p: 2, date: '2026-10-02' }] },
    { id: 't3', emp: 'e1', plan: 'H1 2026', type: 'Support', title: 'CRM licence upgrade', description: 'Needed the forecasting module for pipeline reviews.',
      duration: 1, cadence: 'Weekly', start: '2026-02-02', stage: 'Closed out',
      reviews: [{ p: 0, date: '2026-02-06' }, { p: 1, date: '2026-02-13' }, { p: 2, date: '2026-02-20' }, { p: 3, date: '2026-02-27' }],
      closeout: { submitted: '2026-03-02', evidence: 'CRM licence confirmation.pdf', allReviews: true, implementation: 'Weekly forecast now goes to Tari every Monday.',
        lm: { date: '2026-04-02', evidenceOk: true, reviewsOk: true, implemented: 'Yes', comment: 'Forecasts are on time every week.' },
        pl: { date: '2026-04-06', comment: 'Good.' }, hr: { date: '2026-04-09', decision: 'Approved' } } },
    { id: 't4', emp: 'e2', plan: 'H1 2026', type: 'Developmental', title: 'Presentation skills coaching', description: 'Nervous presenting findings to client boards.',
      function: 'Client delivery', expected: 'Presents steering committee updates alone', intervention: 'Coaching', measure: 'Two steering committee presentations rated good by the engagement lead',
      duration: 3, cadence: 'Monthly', start: '2026-07-01', stage: 'With line manager',
      reviews: [{ p: 0, date: '2026-07-29' }, { p: 1, date: '2026-08-27' }, { p: 2, date: '2026-09-29' }],
      closeout: { submitted: '2026-10-20', evidence: 'Coaching completion letter.pdf', allReviews: true, implementation: 'I will present the monthly steering update for the Lagos State project and coach Ibrahim on slide structure.' } },
    { id: 't5', emp: 'e3', plan: 'H1 2026', type: 'Developmental', title: 'SQL fundamentals', description: 'Relies on others for data pulls.',
      function: 'Data and analytics', expected: 'Writes his own client data queries', intervention: 'Training', measure: 'Course certificate and three client queries reviewed',
      duration: 3, cadence: 'Fortnightly', start: '2026-08-03', stage: 'With line manager',
      reviews: [0, 1, 2, 3, 4, 5, 6].map(p => ({ p, date: ['2026-08-14', '2026-08-28', '2026-09-11', '2026-09-25', '2026-10-09', '2026-10-23', '2026-10-30'][p] })),
      closeout: { submitted: '2026-11-25', evidence: 'https://learn.example.com/cert/sql-1043', allReviews: true, implementation: 'I will write the weekly KPI extract for the Public Sector dashboard myself.' } },
    { id: 't6', emp: 'e4', plan: 'H1 2026', type: 'Developmental', title: 'Lead a client workstream', description: 'Ready to manage a small team.',
      function: 'Team Lead role', expected: 'Runs a three-person workstream end to end', intervention: 'Project stretch', measure: 'Workstream delivered on time; team feedback at the end',
      duration: 6, cadence: 'Monthly', start: '2026-04-01', stage: 'With Pillar Lead',
      reviews: [0, 1, 2, 3, 4, 5].map(p => ({ p, date: ['2026-04-28', '2026-05-29', '2026-06-26', '2026-07-31', '2026-08-28', '2026-09-25'][p] })),
      closeout: { submitted: '2026-10-05', evidence: 'Workstream close report.docx', allReviews: true, implementation: 'I will take the lead on the next FCT phase and mentor Ibrahim.',
        lm: { date: '2026-11-06', evidenceOk: true, reviewsOk: true, implemented: 'Yes', comment: 'She ran the workstream well and the team rated her highly.' } } },
    { id: 't7', emp: 'e2', plan: 'H1 2026', type: 'Developmental', title: 'Public procurement certification', description: 'Needed to bid on public sector tenders.',
      function: 'Business development', expected: 'Prepares compliant tender responses', intervention: 'Certification', measure: 'Certificate and one compliant tender submitted',
      duration: 6, cadence: 'Monthly', start: '2026-03-02', stage: 'With HR',
      reviews: [0, 1, 2, 3, 4, 5].map(p => ({ p, date: ['2026-03-27', '2026-04-24', '2026-05-29', '2026-06-26', '2026-07-31', '2026-08-28'][p] })),
      closeout: { submitted: '2026-09-07', evidence: 'Procurement certificate.pdf', allReviews: true, implementation: 'I now check every public sector tender for compliance before it goes out.',
        lm: { date: '2026-10-08', evidenceOk: true, reviewsOk: true, implemented: 'Yes', comment: 'He reviewed the Ogun State tender and it passed compliance first time.' },
        pl: { date: '2026-11-12', comment: 'Well done. A clear return on the course.' } } },
    { id: 't8', emp: 'e3', plan: 'H1 2026', type: 'Developmental', title: 'Time management training', description: 'Deadlines were slipping on two projects.',
      function: 'Client delivery', expected: 'Meets internal deadlines without reminders', intervention: 'Training', measure: 'No missed internal deadlines for a quarter',
      duration: 3, cadence: 'Monthly', start: '2026-04-01', stage: 'With HR',
      reviews: [{ p: 0, date: '2026-04-30' }, { p: 1, date: '2026-05-29' }, { p: 2, date: '2026-06-30' }],
      closeout: { submitted: '2026-07-06', evidence: 'Course attendance email', allReviews: true, implementation: 'I will plan my week every Monday.',
        lm: { date: '2026-08-07', evidenceOk: true, reviewsOk: true, implemented: 'No', comment: 'Two internal deadlines missed since the course. No change seen.' },
        pl: { date: '2026-08-20', comment: 'Agree with Tari. HR should follow this up.' } } },
    { id: 't9', emp: 'e5', plan: 'H1 2026', type: 'Developmental', title: 'Product management fundamentals', description: 'Moving from delivery into product ownership.',
      function: 'Platforms', expected: 'Owns the backlog for one client platform', intervention: 'Training', measure: 'Backlog review by the Pillar Lead',
      duration: 6, cadence: 'Monthly', start: '2026-05-04', stage: 'In progress',
      reviews: [0, 1, 2, 3, 4].map(p => ({ p, date: '2026-' + String(5 + p).padStart(2, '0') + '-28' })) },
    { id: 't10', emp: 'e6', plan: 'H1 2026', type: 'Support', title: 'Analytics workstation', description: 'Laptop cannot run the modelling tools.',
      duration: 2, cadence: 'Fortnightly', start: '2026-10-05', stage: 'In progress', reviews: [{ p: 0, date: '2026-10-16' }, { p: 1, date: '2026-10-30' }, { p: 2, date: '2026-11-13' }],
      ext: { months: 1, reason: 'The supplier has moved delivery to mid-December. Segun is still on the old laptop.', by: 'x1', date: '2026-11-26', stage: 'With HR', pl: { by: 'pl2', date: '2026-11-28', comment: 'Agreed. One month is enough.' } } },
    { id: 't11', emp: 'e7', plan: 'H1 2026', type: 'Developmental', title: 'Facilitation masterclass', description: 'Leading client workshops next year.',
      function: 'Strategy', expected: 'Runs client strategy workshops alone', intervention: 'Training', measure: 'Two workshops rated good by clients',
      duration: 12, cadence: 'Quarterly', start: '2026-02-02', stage: 'In progress', reviews: [{ p: 0, date: '2026-04-20' }, { p: 1, date: '2026-07-15' }, { p: 2, date: '2026-10-21' }] },
    // Waiting for HR to set the duration.
    { id: 't12', emp: 'e1', plan: 'H1 2026', type: 'Developmental', title: 'Proposal writing', description: 'Proposals need heavy edits before they go to clients.', created: '2026-12-01',
      function: 'Business development', expected: 'Writes client-ready proposal sections first time', intervention: 'Training', measure: 'Two proposals submitted with no structural edits from the line manager',
      duration: null, cadence: 'Monthly', start: null, stage: 'Duration to set', reviews: [], setup: {} },
    { id: 't13', emp: 'e7', plan: 'H2 2026', type: 'Developmental', title: 'Mentoring from a transformation partner', description: 'Moving into engagement management next year.', created: '2026-11-19',
      function: 'Engagement management', expected: 'Runs a mid-size transformation engagement end to end', intervention: 'Mentoring', measure: 'Engagement review at the end of H1 2027',
      duration: null, cadence: 'Quarterly', start: null, stage: 'Duration to set', reviews: [], setup: {} },
    // HR has set it; the line manager approves next.
    { id: 't14', emp: 'e4', plan: 'H1 2026', type: 'Developmental', title: 'Data visualisation', description: 'Client dashboards are hard to read.', created: '2026-11-24',
      function: 'Data and analytics', expected: 'Builds clear client dashboards without design help', intervention: 'Training', measure: 'Certificate and one client dashboard reviewed by the line manager',
      duration: 3, cadence: 'Monthly', start: null, stage: 'Duration with line manager', reviews: [], setup: { hr: { by: 'hr1', date: '2026-12-01', duration: 3 } } },
    // The line manager has approved; the Pillar Lead approves next.
    { id: 't15', emp: 'e3', plan: 'H1 2026', type: 'Support', title: 'Mentor for client meetings', description: 'Freezes when clients push back.', created: '2026-11-20',
      duration: 2, cadence: 'Fortnightly', start: null, stage: 'Duration with Pillar Lead', reviews: [], setup: { hr: { by: 'hr1', date: '2026-11-26', duration: 2 }, lm: { by: 'm1', date: '2026-11-30' } } },
  ],

  notifications: [
    { id: 'nt7', to: 'hr', date: '2026-12-01', text: 'Set a duration for Funke Ajayi\'s need "Proposal writing".', link: '#/need/t12' },
    { id: 'nt8', to: 'manager', date: '2026-12-01', text: 'HR set 3 months for Amaka Obi\'s need "Data visualisation". Please approve it.', link: '#/need/t14' },
    { id: 'nt9', to: 'pillarLead', date: '2026-11-30', text: 'Approve the duration for Ibrahim Musa\'s need "Mentor for client meetings".', link: '#/need/t15' },
    { id: 'nt1', to: 'employee', date: '2026-11-14', text: 'Your November check-in has been recorded. Please acknowledge it.', link: '#/checkin/c5' },
    { id: 'nt2', to: 'employee', date: '2026-11-12', text: 'Tari asked a question about your evidence "Ministry of Finance proposal.pdf".', link: '#/goal/k1' },
    { id: 'nt3', to: 'manager',  date: '2026-11-29', text: 'Support action overdue: introduce Funke to the Ministry of Finance procurement lead.', link: '#/checkin/c5' },
    { id: 'nt4', to: 'manager',  date: '2026-12-01', text: 'Adaeze sent back Ibrahim Musa\'s development plan. Changes are needed before it can move forward.', link: '#/idp/e3' },
    { id: 'nt5', to: 'pillarLead', date: '2026-12-02', text: 'Chinonso Eze\'s support and developmental needs are ready for your review.', link: '#/idp/e2' },
    { id: 'nt6', to: 'hr', date: '2026-11-27', text: 'Approved support and developmental needs for Segun Afolabi are ready to view.', link: '#/idp/e6' },
  ],

  audit: [
    { at: '2026-09-30T23:59', by: 'system', what: 'Locked the Q3 snapshot for Funke Ajayi' },
    { at: '2026-11-14T15:10', by: 'm1', what: 'Completed the November check-in with Funke Ajayi' },
  ],
};
