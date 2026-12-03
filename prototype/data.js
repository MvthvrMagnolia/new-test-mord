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
        { id: 'u1', date: '2026-07-31', by: 'e1', value: 46000000, note: 'Two renewals closed.', blocker: '', next: 'Chase the FCT proposal.' },
        { id: 'u2', date: '2026-08-31', by: 'e1', value: 41000000, note: 'One renewal moved to September.', blocker: '', next: 'Close the September renewal.' },
        { id: 'u3', date: '2026-09-30', by: 'e1', value: 38000000, note: 'Ministry deal slipped.', blocker: 'Waiting on a budget release.', next: 'Meet the procurement lead.' },
        { id: 'u4', date: '2026-10-31', by: 'e1', value: 33000000, note: 'Two public sector deals moved to Q1.', blocker: 'No access to the Ministry of Finance procurement lead.', next: 'Ask Tari for an introduction.' },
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
        { id: 'u5', date: '2026-09-30', by: 'e1', value: 86, note: 'Q3 survey closed at 86%.', blocker: '', next: 'Follow up the two neutral scores.' },
        { id: 'u6', date: '2026-11-20', by: 'e1', value: 88, note: 'Interim pulse across my four accounts.', blocker: '', next: 'Q4 survey goes out on 8 December.' },
      ],
      evidence: [
        { id: 'v3', title: 'Q3 client satisfaction results.xlsx', kind: 'file', source: 'Upload', addedBy: 'e1', date: '2026-10-02', status: 'Accepted' },
        { id: 'v4', title: 'Thank-you email from FCT', kind: 'link', source: 'Outlook', addedBy: 'e1', date: '2026-11-21', status: 'Pending review' },
      ] },
    { id: 'k3', owner: 'e1', target: 'Deliver 4 product releases each quarter', description: 'Ship planned releases on schedule', weight: 35,
      measurement: 'Release log signed off by the product owner', keyActions: ['Agree release scope at the start of each quarter'], timeline: 'Quarterly',
      kind: 'cumulative', unit: 'count', targetValue: 4, periodStart: '2026-10-01', periodEnd: '2026-12-31', source: 'Release log',
      updates: [
        { id: 'u7', date: '2026-09-30', by: 'e1', value: 4, note: 'Q3 closed with four releases.', blocker: '', next: 'Agree Q4 scope.', period: 'Q3' },
        { id: 'u8', date: '2026-11-20', by: 'e1', value: 2, note: 'R3.2 and R3.3 shipped.', blocker: 'R3.4 waits on client test data.', next: 'Ship R3.4 by 12 December.' },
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
        { id: 'n1', type: 'Developmental', title: 'Advanced Excel and financial modelling', description: 'Pricing models still need an analyst to check them.',
          function: 'Finance', expected: 'Builds client pricing models without analyst support', intervention: 'Training', measure: 'Certificate, then one client model reviewed by the line manager' },
        { id: 'n2', type: 'Support', title: 'Second monitor', description: 'Model reviews are slow on a single laptop screen.' }],
      history: [{ at: '2026-12-02', by: 'm1', what: 'Submitted to the Pillar Lead' }] },
    e3: { status: 'Needs Changes', submitted: '2026-11-28', hrReturns: 0, plNote: 'Be specific about the coaching goal and how we will measure it.', needs: [
        { id: 'n3', type: 'Developmental', title: 'Presentation skills', description: 'Needs more confidence in client meetings.',
          function: 'Client delivery', expected: 'Better presentations', intervention: 'Coaching', measure: 'Feedback' }],
      history: [{ at: '2026-11-28', by: 'm1', what: 'Submitted to the Pillar Lead' }, { at: '2026-12-01', by: 'pl1', what: 'Sent back: Be specific about the coaching goal and how we will measure it.' }] },
    e4: { status: 'Draft', needs: [], history: [], hrReturns: 0 },
    e5: { status: 'With HR', submitted: '2026-11-21', hrReturns: 0, needs: [
        { id: 'n4', type: 'Developmental', title: 'AWS Solutions Architect Associate', description: 'Leads the platform build for two clients.',
          function: 'Platforms', expected: 'Designs client cloud estates without external architects', intervention: 'Certification', measure: 'Passes the certification exam by Q2 2027' }],
      history: [{ at: '2026-11-21', by: 'x1', what: 'Submitted to the Pillar Lead' }, { at: '2026-11-24', by: 'pl2', what: 'Approved and sent to HR' }] },
    e6: { status: 'With HR', submitted: '2026-11-25', hrReturns: 0, needs: [
        { id: 'n5', type: 'Support', title: 'Lighter client load during certification study', description: 'Two client projects at once through January.' }],
      history: [{ at: '2026-11-25', by: 'x1', what: 'Submitted to the Pillar Lead' }, { at: '2026-11-27', by: 'pl2', what: 'Approved and sent to HR' }] },
    e7: { status: 'Documented', submitted: '2026-11-10', documented: '2026-11-19', hrReturns: 0, needs: [
        { id: 'n6', type: 'Developmental', title: 'Mentoring from a transformation partner', description: 'Moving into engagement management next year.',
          function: 'Engagement management', expected: 'Runs a mid-size transformation engagement end to end', intervention: 'Mentoring', measure: 'Engagement review at the end of H1 2027' }],
      history: [{ at: '2026-11-10', by: 'x2', what: 'Submitted to the Pillar Lead' }, { at: '2026-11-12', by: 'pl3', what: 'Approved and sent to HR' }, { at: '2026-11-19', by: 'hr1', what: 'Documented for planning' }] },
  },

  notifications: [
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
