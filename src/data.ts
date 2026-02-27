// @ts-nocheck
export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', section: 'Operations' },
  { id: 'nodes', label: 'Satellite Nodes', icon: 'Satellite', section: 'Operations' },
  { id: 'deployments', label: 'Deployments', icon: 'Rocket', section: 'Operations' },
  { id: 'threats', label: 'Threat Monitor', icon: 'ShieldAlert', section: 'Operations' },
  { id: 'compliance', label: 'Compliance', icon: 'ClipboardCheck', section: 'Operations' },
  { id: 'users', label: 'User Management', icon: 'Users', section: 'Operations' },
  { id: 'overview', label: 'Platform Overview', icon: 'Globe', section: 'Information' },
  { id: 'architecture', label: 'Architecture', icon: 'Layers', section: 'Information' },
  { id: 'usecases', label: 'Use Cases', icon: 'Target', section: 'Information' },
  { id: 'comparison', label: 'Comparison', icon: 'GitCompare', section: 'Information' },
  { id: 'trust', label: 'Trust & Sovereignty', icon: 'Shield', section: 'Information' },
  { id: 'resources', label: 'Resources', icon: 'FileText', section: 'Information' },
]

export const statsCards = [
  { label: 'Active Nodes', value: 24, icon: 'Satellite', change: '+3 this month', color: '#10B981' },
  { label: 'Active Threats', value: 7, icon: 'ShieldAlert', change: '-2 from last week', color: '#EF4444' },
  { label: 'Compliance Score', value: '94%', icon: 'ClipboardCheck', change: '+2% this quarter', color: '#3B82F6' },
  { label: 'Deployments', value: 12, icon: 'Rocket', change: '3 pending', color: '#f59e0b' },
]

export const nodes = [
  { id: 'SAT-001', name: 'Guardian Alpha', orbit: 'GEO', status: 'Operational', security: 98, encryption: 'AES-256-GCM + ML-KEM', lastContact: '2026-02-27T14:23:00Z', modules: ['TT&C Encryption Engine', 'Command Authentication', 'Key Management'], location: '35,786 km — 45.0°E', mission: 'Strategic SATCOM', uptime: '99.97%', firmware: 'v4.2.1', keyRotation: '2026-02-25T08:00:00Z' },
  { id: 'SAT-002', name: 'Guardian Beta', orbit: 'LEO', status: 'Operational', security: 95, encryption: 'AES-256-GCM + ML-KEM', lastContact: '2026-02-27T14:21:00Z', modules: ['TT&C Encryption Engine', 'Anomaly Detection', 'Constellation Manager'], location: '550 km — SSO 97.4°', mission: 'Earth Observation', uptime: '99.92%', firmware: 'v4.2.1', keyRotation: '2026-02-26T12:00:00Z' },
  { id: 'SAT-003', name: 'Guardian Gamma', orbit: 'MEO', status: 'Degraded', security: 78, encryption: 'AES-256-GCM', lastContact: '2026-02-27T13:45:00Z', modules: ['TT&C Encryption Engine', 'Command Authentication'], location: '20,200 km — 56.0°', mission: 'Navigation Augmentation', uptime: '98.41%', firmware: 'v4.1.3', keyRotation: '2026-02-20T08:00:00Z' },
  { id: 'SAT-004', name: 'Guardian Delta', orbit: 'LEO', status: 'Operational', security: 97, encryption: 'AES-256-GCM + ML-KEM', lastContact: '2026-02-27T14:22:00Z', modules: ['TT&C Encryption Engine', 'Secure Boot', 'Anomaly Detection', 'ISL Encryption'], location: '500 km — 53.0°', mission: 'Broadband Constellation', uptime: '99.95%', firmware: 'v4.2.1', keyRotation: '2026-02-27T06:00:00Z' },
  { id: 'SAT-005', name: 'Guardian Epsilon', orbit: 'GEO', status: 'Operational', security: 96, encryption: 'AES-256-GCM + ML-KEM', lastContact: '2026-02-27T14:20:00Z', modules: ['TT&C Encryption Engine', 'Command Authentication', 'Key Management', 'Ground Station Gateway'], location: '35,786 km — 13.0°E', mission: 'Military SATCOM', uptime: '99.99%', firmware: 'v4.2.1', keyRotation: '2026-02-26T08:00:00Z' },
  { id: 'SAT-006', name: 'Guardian Zeta', orbit: 'LEO', status: 'Offline', security: 0, encryption: 'N/A', lastContact: '2026-02-25T09:12:00Z', modules: ['TT&C Encryption Engine'], location: '520 km — 98.0°', mission: 'ISR Payload', uptime: '87.2%', firmware: 'v4.0.9', keyRotation: '2026-02-15T08:00:00Z' },
  { id: 'SAT-007', name: 'Guardian Eta', orbit: 'MEO', status: 'Operational', security: 92, encryption: 'AES-256-GCM + ML-KEM', lastContact: '2026-02-27T14:19:00Z', modules: ['TT&C Encryption Engine', 'Constellation Manager', 'Anomaly Detection'], location: '20,200 km — 64.8°', mission: 'PNT Augmentation', uptime: '99.88%', firmware: 'v4.2.0', keyRotation: '2026-02-24T08:00:00Z' },
  { id: 'SAT-008', name: 'Guardian Theta', orbit: 'LEO', status: 'Operational', security: 94, encryption: 'AES-256-GCM + ML-KEM', lastContact: '2026-02-27T14:18:00Z', modules: ['TT&C Encryption Engine', 'Secure Boot', 'ISL Encryption'], location: '480 km — 51.6°', mission: 'Broadband Constellation', uptime: '99.91%', firmware: 'v4.2.1', keyRotation: '2026-02-27T04:00:00Z' },
]

export const deployments = [
  { id: 'DEP-001', name: 'Constellation Alpha Rollout', type: 'Sovereign On-Premises', status: 'Active', nodes: 8, startDate: '2025-11-15', completion: 87, environment: 'Classified Enclave', region: 'EU-Central' },
  { id: 'DEP-002', name: 'Ground Station Network Upgrade', type: 'Ground Station Distributed', status: 'In Progress', nodes: 4, startDate: '2026-01-10', completion: 62, environment: 'On-Premises', region: 'NATO-Wide' },
  { id: 'DEP-003', name: 'PQC Migration Phase 1', type: 'Hybrid Deployment', status: 'Scheduled', nodes: 24, startDate: '2026-03-01', completion: 0, environment: 'Hybrid', region: 'Global' },
  { id: 'DEP-004', name: 'LEO Mesh Security Layer', type: 'Sovereign On-Premises', status: 'Active', nodes: 12, startDate: '2025-09-20', completion: 95, environment: 'Classified Enclave', region: 'EU-South' },
  { id: 'DEP-005', name: 'Emergency Lockdown Drill', type: 'Coalition Operations', status: 'Completed', nodes: 6, startDate: '2026-02-01', completion: 100, environment: 'On-Premises', region: 'Nordic' },
  { id: 'DEP-006', name: 'ISL Encryption Enablement', type: 'Sovereign On-Premises', status: 'In Progress', nodes: 16, startDate: '2026-01-25', completion: 41, environment: 'Classified Enclave', region: 'EU-Central' },
]

export const threats = [
  { id: 'THR-001', type: 'Command Spoofing', severity: 'Critical', status: 'Active', target: 'SAT-003', detected: '2026-02-27T11:30:00Z', description: 'Anomalous command patterns detected on TT&C uplink channel. Potential fabricated command injection attempt.', mitigation: 'Command authentication activated. All commands require dual-operator approval until cleared.', module: 'Command Authentication Module' },
  { id: 'THR-002', type: 'Signal Jamming', severity: 'High', status: 'Active', target: 'SAT-002', detected: '2026-02-27T09:15:00Z', description: 'Intermittent RF interference detected on downlink frequency. Pattern consistent with deliberate jamming.', mitigation: 'Adaptive link management engaged. Frequency hopping protocol activated.', module: 'TT&C Encryption Engine' },
  { id: 'THR-003', type: 'Telemetry Anomaly', severity: 'High', status: 'Investigating', target: 'SAT-003', detected: '2026-02-26T22:00:00Z', description: 'Subtle deviation in thermal subsystem telemetry readings. Potential data manipulation detected by anomaly engine.', mitigation: 'Behavioural baseline comparison initiated. SOC alert raised for investigation.', module: 'Telemetry Anomaly Engine' },
  { id: 'THR-004', type: 'Ground Station Probe', severity: 'High', status: 'Active', target: 'GS-EU-02', detected: '2026-02-27T06:45:00Z', description: 'Repeated authentication attempts against ground station management interface from unrecognised IP range.', mitigation: 'IP range blocked. Network segmentation verified. Access logs under review.', module: 'Ground Station Security Gateway' },
  { id: 'THR-005', type: 'Replay Attack', severity: 'Critical', status: 'Resolved', target: 'SAT-001', detected: '2026-02-25T15:20:00Z', description: 'Retransmission of captured command sequence detected. Monotonic counter mismatch triggered rejection.', mitigation: 'Attack automatically blocked by replay protection. Sequence counters verified across all assets.', module: 'Command Authentication Module' },
  { id: 'THR-006', type: 'Supply Chain Alert', severity: 'High', status: 'Investigating', target: 'Firmware Pipeline', detected: '2026-02-26T10:00:00Z', description: 'Integrity check anomaly in firmware build pipeline. Binary attestation mismatch detected during pre-deployment verification.', mitigation: 'Build pipeline quarantined. Firmware deployment paused pending full supply chain audit.', module: 'Secure Boot & Firmware Guard' },
  { id: 'THR-007', type: 'SIGINT Collection', severity: 'Emerging', status: 'Monitoring', target: 'Constellation', detected: '2026-02-20T00:00:00Z', description: 'Intelligence assessment indicates increased harvest-now-decrypt-later activity targeting constellation downlinks.', mitigation: 'Hybrid PQC mode verified active on all operational nodes. Key refresh schedule accelerated.', module: 'Crypto Agility Framework' },
]

export const complianceItems = [
  { id: 'CMP-001', framework: 'ISO 27001', status: 'Compliant', score: 96, lastAudit: '2026-01-15', nextAudit: '2026-07-15', auditor: 'TUV SUD', findings: 2, critical: 0, evidence: 47 },
  { id: 'CMP-002', framework: 'NIS2 Article 21', status: 'Compliant', score: 91, lastAudit: '2026-02-01', nextAudit: '2026-08-01', auditor: 'Internal', findings: 5, critical: 0, evidence: 38 },
  { id: 'CMP-003', framework: 'Common Criteria', status: 'In Progress', score: 72, lastAudit: '2025-12-10', nextAudit: '2026-06-10', auditor: 'BSI', findings: 8, critical: 1, evidence: 29 },
  { id: 'CMP-004', framework: 'NATO STANAG', status: 'Compliant', score: 94, lastAudit: '2026-01-20', nextAudit: '2026-07-20', auditor: 'NCSA', findings: 3, critical: 0, evidence: 42 },
  { id: 'CMP-005', framework: 'FIPS 140-3', status: 'Pending Review', score: 88, lastAudit: '2025-11-30', nextAudit: '2026-05-30', auditor: 'NIST Lab', findings: 4, critical: 0, evidence: 35 },
  { id: 'CMP-006', framework: 'ESA ECSS-Q-ST-80', status: 'Compliant', score: 93, lastAudit: '2026-02-10', nextAudit: '2026-08-10', auditor: 'ESA QA', findings: 1, critical: 0, evidence: 31 },
]

export const evidenceItems = [
  { id: 'EVD-001', title: 'Key Rotation Audit Log', framework: 'ISO 27001', type: 'Log Export', date: '2026-02-25', status: 'Approved' },
  { id: 'EVD-002', title: 'Penetration Test Report — Ground Segment', framework: 'NATO STANAG', type: 'Test Report', date: '2026-02-20', status: 'Approved' },
  { id: 'EVD-003', title: 'NIS2 Risk Assessment Matrix', framework: 'NIS2 Article 21', type: 'Assessment', date: '2026-02-15', status: 'Approved' },
  { id: 'EVD-004', title: 'Incident Response Drill Record', framework: 'ISO 27001', type: 'Drill Record', date: '2026-02-10', status: 'Approved' },
  { id: 'EVD-005', title: 'Firmware Signing Chain Verification', framework: 'FIPS 140-3', type: 'Verification', date: '2026-02-08', status: 'Pending Review' },
  { id: 'EVD-006', title: 'CC Evaluation Technical Report', framework: 'Common Criteria', type: 'Evaluation', date: '2026-02-05', status: 'In Progress' },
  { id: 'EVD-007', title: 'Supply Chain Attestation Records', framework: 'ESA ECSS-Q-ST-80', type: 'Attestation', date: '2026-01-30', status: 'Approved' },
  { id: 'EVD-008', title: 'HSM Key Ceremony Documentation', framework: 'NATO STANAG', type: 'Ceremony Log', date: '2026-01-25', status: 'Approved' },
]

export const users = [
  { id: 'USR-001', name: 'Col. Anna Richter', role: 'Mission Commander', status: 'Active', clearance: 'NATO SECRET', lastLogin: '2026-02-27T13:00:00Z', permissions: ['Full Command Authority', 'Key Management', 'Emergency Lockdown'] },
  { id: 'USR-002', name: 'Maj. Erik Lindqvist', role: 'Security Officer', status: 'Active', clearance: 'EU SECRET', lastLogin: '2026-02-27T12:30:00Z', permissions: ['Threat Monitoring', 'Compliance Audit', 'Incident Response'] },
  { id: 'USR-003', name: 'Dr. Sofia Novak', role: 'Crypto Engineer', status: 'Active', clearance: 'NATO SECRET', lastLogin: '2026-02-27T11:45:00Z', permissions: ['Key Management', 'Algorithm Configuration', 'Firmware Signing'] },
  { id: 'USR-004', name: 'Lt. Marco Ferreira', role: 'Ground Station Operator', status: 'Active', clearance: 'EU CONFIDENTIAL', lastLogin: '2026-02-27T14:10:00Z', permissions: ['TT&C Operations', 'Telemetry Monitoring'] },
  { id: 'USR-005', name: 'Ing. Klaus Weber', role: 'Systems Integrator', status: 'Inactive', clearance: 'NATO SECRET', lastLogin: '2026-02-20T09:00:00Z', permissions: ['API Integration', 'Deployment Configuration'] },
  { id: 'USR-006', name: 'Cpt. Helena Papadopoulos', role: 'Constellation Manager', status: 'Active', clearance: 'NATO SECRET', lastLogin: '2026-02-27T10:20:00Z', permissions: ['Constellation Ops', 'ISL Management', 'Node Isolation'] },
]

export const activityFeed = [
  { id: 1, action: 'Threat detected', detail: 'Command spoofing attempt on SAT-003 TT&C uplink', time: '2026-02-27T14:30:00Z', type: 'threat', user: 'System' },
  { id: 2, action: 'Key rotation completed', detail: 'SAT-008 session keys refreshed successfully', time: '2026-02-27T14:15:00Z', type: 'security', user: 'Dr. Sofia Novak' },
  { id: 3, action: 'Deployment milestone', detail: 'DEP-004 LEO Mesh Security Layer at 95% completion', time: '2026-02-27T13:45:00Z', type: 'deployment', user: 'System' },
  { id: 4, action: 'Compliance audit', detail: 'ESA ECSS-Q-ST-80 audit completed — 1 finding', time: '2026-02-27T12:00:00Z', type: 'compliance', user: 'Maj. Erik Lindqvist' },
  { id: 5, action: 'Firmware update', detail: 'SAT-007 firmware updated to v4.2.0', time: '2026-02-27T10:30:00Z', type: 'update', user: 'Ing. Klaus Weber' },
  { id: 6, action: 'Node status change', detail: 'SAT-006 marked offline — investigating telemetry loss', time: '2026-02-25T09:15:00Z', type: 'alert', user: 'System' },
  { id: 7, action: 'Replay attack blocked', detail: 'THR-005 on SAT-001 automatically mitigated', time: '2026-02-25T15:20:00Z', type: 'threat', user: 'System' },
  { id: 8, action: 'User login', detail: 'Col. Anna Richter authenticated via MFA', time: '2026-02-27T13:00:00Z', type: 'auth', user: 'Col. Anna Richter' },
  { id: 9, action: 'Evidence submitted', detail: 'EVD-005 Firmware Signing Chain Verification uploaded', time: '2026-02-27T09:00:00Z', type: 'compliance', user: 'Dr. Sofia Novak' },
  { id: 10, action: 'Emergency drill', detail: 'DEP-005 Emergency Lockdown Drill completed successfully', time: '2026-02-27T08:00:00Z', type: 'deployment', user: 'Cpt. Helena Papadopoulos' },
]
