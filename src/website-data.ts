// @ts-nocheck
export const hero = {
  headline: 'Satellite Command & Communications Security',
  subheadline: 'Sovereign-Grade Protection for Satellite Missions',
  description: 'SecureSat Guardian protects TT&C channels, SATCOM links, payload data, and ground station operations against state-level threats and quantum-era risks. Defence-aligned. Mission-critical. Sovereign by design.',
  ctas: ['Request Technical Briefing', 'Download Capability Statement'],
  badges: ['NATO / EU SECRET Clearance', 'ISO 9001 & 27001 (TUV SUD)', 'ESA Registered Entity', 'EU-funded Space Research'],
}

export const ttcFoundation = {
  label: 'Foundational',
  title: 'Why TT&C Security Matters',
  description: 'Telemetry, Tracking, and Command (TT&C) is the lifeline of every satellite mission. It governs how ground operators monitor spacecraft health, track orbital position, and issue commands. A compromised TT&C channel means loss of sovereign control over national space assets.',
  pillars: [
    { name: 'Telemetry', description: 'Downlink data streams reporting satellite health, subsystem status, and sensor readings. Integrity protection prevents falsified status reports.' },
    { name: 'Tracking', description: 'Ranging and positioning signals that determine orbital parameters. Anti-spoofing measures prevent adversarial position manipulation.' },
    { name: 'Command', description: 'Authenticated uplink instructions controlling satellite behaviour. Command authentication prevents unauthorised manoeuvres and decommissioning.' },
  ],
}

export const capabilities = [
  { title: 'TT&C Security', description: 'End-to-end encryption and authentication for telemetry, tracking, and command channels. Protection against interception and unauthorised command injection.' },
  { title: 'Anti-Spoofing & Replay Protection', description: 'Real-time detection and mitigation of spoofed signals and replayed command sequences targeting satellite uplink channels.' },
  { title: 'Sovereign Key Management', description: 'HSM-integrated key lifecycle management with sovereign custody. Key injection, rotation, and revocation under national authority control.' },
  { title: 'Post-Quantum Cryptography', description: 'Hybrid classical-quantum cryptographic modes with crypto agility. Future-proof protection for long-duration missions.' },
  { title: 'Secure Boot & Firmware Integrity', description: 'Cryptographically verified boot chain and firmware update integrity. Prevention of supply-chain compromise at the hardware level.' },
  { title: 'Ground Station Zero-Trust', description: 'Zero-trust architecture integration for ground segment operations. Mutual authentication between ground stations and orbital assets.' },
  { title: 'Constellation Readiness', description: 'Scalable architecture supporting LEO, MEO, and GEO constellations. Inter-satellite link security for mesh network topologies.' },
  { title: 'Anomaly Detection', description: 'Continuous telemetry monitoring with behavioural analysis. Early detection of anomalous command patterns and signal interference.' },
  { title: 'Integration API Layer', description: 'Standards-based API interfaces for mission control systems and SOC tooling. Seamless integration with existing defence infrastructure.' },
  { title: 'Deployment Flexibility', description: 'Sovereign on-premises deployment, classified enclave operation, or hybrid models. Adapted to national security requirements.' },
]

export const useCases = [
  {
    id: 'UC-01', title: 'TT&C Command Spoofing Prevention', domain: 'Space Segment', priority: 'Mission Critical',
    scenario: 'An adversary with RF transmission capability targets the satellite uplink frequency to inject fabricated commands. These commands could trigger unintended orbital manoeuvres, payload deactivation, or forced decommissioning. The attack exploits weak or absent command authentication on the TT&C uplink channel.',
    impact: ['Loss of sovereign control over satellite manoeuvres and payload operations', 'Potential collision risk from unauthorised orbital changes', 'Mission termination through forced decommissioning commands', 'Degraded confidence in command channel integrity across the constellation'],
    response: ['Cryptographic command signing with per-satellite key material ensures only authorised ground stations can issue valid commands', 'Multi-step authorisation workflow for critical commands (manoeuvre, decommission) requiring dual-operator approval', 'Replay protection via monotonic sequence counters and timestamp-bounded acceptance windows', 'Command whitelisting restricts executable command sets per mission phase'],
    mechanisms: ['HMAC-based or digital signature-based command authentication codes', 'Monotonic sequence numbering with configurable rollover policy', 'Timestamp validation with clock drift tolerance parameters', 'Command whitelist enforcement per mission phase configuration', 'Multi-party authorisation protocol for critical command categories', 'Real-time command rejection logging and alerting', 'Per-satellite unique keying material preventing cross-asset spoofing'],
    modules: ['Post-Quantum Cryptographic Core', 'Sovereign Key Management', 'Threat Intelligence & Monitoring'],
    deploymentFit: 'Sovereign on-premises or classified enclave deployment. Command signing keys managed within national HSM infrastructure.',
    evidence: ['Threat modelling covers known TT&C uplink attack vectors including signal replay and command injection', 'Penetration testing includes RF-layer command spoofing simulation', 'Full audit trail of command authentication successes and failures', 'Red-team exercises validate authorisation workflow resistance'],
    relatedReading: ['Post-Quantum Cryptographic Architecture', 'System Architecture & Modules', 'Ground Station Compromise Mitigation', 'Telemetry Anomaly Detection'],
  },
  {
    id: 'UC-02', title: 'Ground Station Compromise Mitigation', domain: 'Ground Segment', priority: 'Mission Critical',
    scenario: 'A state-level adversary gains persistent access to a ground station network through supply chain compromise, insider threat, or network exploitation. The attacker attempts to leverage ground station credentials and network position to issue commands to orbital assets or exfiltrate telemetry data.',
    impact: ['Compromised ground station becomes a vector for satellite command injection', 'Telemetry data exfiltration exposing mission intelligence', 'Lateral movement risk across multi-site ground networks', 'Loss of trust in ground-to-orbit communication integrity'],
    response: ['Zero-trust ground station architecture with network segmentation isolating command, telemetry, and administrative functions', 'Least privilege access controls with role-based command authorisation per operator and per mission', 'Independent cryptographic verification at the satellite — commands validated regardless of ground station trust status', 'Blast-radius reduction through per-station key isolation preventing cross-site credential reuse'],
    mechanisms: ['Network micro-segmentation between command, telemetry, and management planes', 'Mutual TLS authentication between all ground segment components', 'Independent on-board command verification not reliant on ground station identity alone', 'Per-station cryptographic key material with independent revocation capability', 'Continuous monitoring with behavioural baselining of ground station activity', 'Privilege escalation detection and automated session termination'],
    modules: ['Ground Station Zero-Trust', 'Sovereign Key Management', 'Threat Intelligence & Monitoring', 'Integration API Layer'],
    deploymentFit: 'Sovereign on-premises deployment across all ground station sites. Classified enclave for key management infrastructure.',
    evidence: ['Threat modelling includes insider threat and supply chain compromise scenarios for ground segment', 'Network penetration testing validates segmentation and lateral movement prevention', 'Audit logging of all ground station access and command issuance events', 'Incident response procedures tested through tabletop exercises'],
    relatedReading: ['Satellite Threat Landscape', 'Sovereign Trust Model', 'TT&C Command Spoofing Prevention', 'Mission Continuity During Cyber Incident'],
  },
  {
    id: 'UC-03', title: 'Quantum Decryption Future-Proofing', domain: 'Lifecycle', priority: 'High',
    scenario: 'Intelligence agencies are known to collect encrypted satellite communications for future decryption when quantum computers become operationally capable — the \'harvest now, decrypt later\' strategy. Satellite missions launching today with 15-25 year lifetimes will operate entirely within the quantum threat window.',
    impact: ['Historical and future telemetry data exposed to retrospective decryption', 'Command channel encryption rendered ineffective against quantum-capable adversaries', 'Long-term mission confidentiality permanently compromised', 'National security implications for classified mission data'],
    response: ['Hybrid cryptographic mode combining classical algorithms with post-quantum candidates for immediate protection', 'Crypto agility framework enabling algorithm replacement without firmware updates or mission interruption', 'Forward-compatible key management supporting PQC key sizes and exchange protocols', 'Proactive transition planning aligned with national and NATO quantum-readiness timelines'],
    mechanisms: ['Hybrid KEM combining ML-KEM (CRYSTALS-Kyber) with ECDH for key establishment', 'Hybrid signatures combining ML-DSA (CRYSTALS-Dilithium) with ECDSA', 'Algorithm abstraction layer enabling hot-swap of cryptographic primitives', 'Configuration-driven algorithm selection without code changes', 'Key management subsystem supporting enlarged PQC key and ciphertext sizes', 'Bandwidth-aware PQC parameter selection for constrained TT&C channels', 'Transition scheduling tools for phased migration across constellation assets'],
    modules: ['Post-Quantum Cryptographic Core', 'Sovereign Key Management', 'Orbital Security Module'],
    deploymentFit: 'All deployment models. Hybrid mode operates transparently across sovereign on-premises, classified enclave, and hybrid configurations.',
    evidence: ['Cryptographic architecture reviewed against CNSA 2.0 transition guidance', 'Performance benchmarking of PQC algorithms on representative space-grade processors', 'Interoperability testing between hybrid and classical-only endpoints', 'Algorithm agility validated through simulated algorithm deprecation exercises'],
    relatedReading: ['Post-Quantum Cryptographic Architecture', 'System Architecture & Modules', 'Inter-Satellite Link Encryption', 'Pre-Launch Secure Key Injection'],
  },
  {
    id: 'UC-04', title: 'Secure Firmware & OTA Update Protection', domain: 'Lifecycle', priority: 'Mission Critical',
    scenario: 'A satellite requires an in-orbit firmware update to address a vulnerability or add capability. The update channel must be protected against supply chain tampering, man-in-the-middle modification, and injection of malicious firmware that could permanently compromise the spacecraft.',
    impact: ['Malicious firmware gains persistent control of satellite bus or payload processors', 'Supply chain compromise introduces dormant implants activated post-update', 'Failed or corrupted update renders satellite subsystems inoperable', 'Inability to patch vulnerabilities leaves known weaknesses exposed indefinitely'],
    response: ['Secure boot chain ensures only cryptographically signed firmware executes on satellite processors', 'Signed firmware update packages with multi-party release authorisation and integrity verification', 'Rollback protection prevents reversion to known-vulnerable firmware versions', 'Supply chain integrity verification through firmware attestation and bill-of-materials validation'],
    mechanisms: ['Hardware-rooted secure boot with chain-of-trust from bootloader to application', 'Code signing with asymmetric keys (PQC-ready) held in sovereign HSM infrastructure', 'Anti-rollback counters preventing installation of outdated firmware images', 'Firmware manifest validation including version, hash, and signing authority checks', 'Staged update deployment with verification checkpoints before commitment', 'Recovery mode with fallback firmware partition for failed update scenarios', 'Build reproducibility and binary attestation for supply chain integrity'],
    modules: ['Integrity & Update Chain', 'Sovereign Key Management', 'Post-Quantum Cryptographic Core'],
    deploymentFit: 'Sovereign on-premises for signing infrastructure. Update distribution via classified or hybrid channels depending on mission classification.',
    evidence: ['Secure boot chain tested against fault injection and glitching attacks', 'Firmware signing process audited as part of ISO 27001 information security management', 'Rollback protection validated through deliberate downgrade attempt testing', 'Supply chain integrity procedures documented and subject to periodic review'],
    relatedReading: ['System Architecture & Modules', 'Satellite Threat Landscape', 'Pre-Launch Secure Key Injection', 'Mission Continuity During Cyber Incident'],
  },
  {
    id: 'UC-05', title: 'Constellation-Wide Attack Containment', domain: 'Space Segment', priority: 'Mission Critical',
    scenario: 'An attacker compromises one satellite in a constellation and attempts to use inter-satellite links or shared credentials to propagate access across the fleet. Without containment boundaries, a single-asset compromise could escalate to constellation-wide loss of control.',
    impact: ['Single compromise escalates to multi-satellite loss of control', 'Shared credentials enable lateral movement across constellation assets', 'Constellation-wide service degradation or denial', 'Recovery complexity multiplied across affected assets'],
    response: ['Key isolation per satellite ensures compromise of one asset\'s keying material does not expose others', 'Cryptographic containment boundaries prevent credential reuse across constellation segments', 'Constellation-scale response automation enables rapid isolation of compromised nodes', 'Independent per-satellite security state assessment prevents cascading trust assumptions'],
    mechanisms: ['Per-satellite unique key sets with independent lifecycle management', 'Cryptographic domain separation between constellation segments', 'Automated compromised-node isolation via authenticated revocation commands', 'Inter-satellite link authentication preventing unauthenticated mesh participation', 'Constellation health monitoring with per-node anomaly scoring', 'Graduated response protocols: isolate, contain, recover, re-key', 'Post-incident re-keying procedures for affected constellation segments'],
    modules: ['Orbital Security Module', 'Sovereign Key Management', 'Threat Intelligence & Monitoring', 'Integration API Layer'],
    deploymentFit: 'Sovereign on-premises for constellation management. Distributed ground station deployment for multi-site command authority.',
    evidence: ['Constellation-scale threat modelling covering lateral movement scenarios', 'Containment boundary testing through simulated single-node compromise exercises', 'Key isolation validation confirming cryptographic independence between assets', 'Recovery procedures tested through constellation re-keying exercises'],
    relatedReading: ['System Architecture & Modules', 'Inter-Satellite Link Encryption', 'Emergency Sovereign Lockdown Mode', 'Mission Continuity During Cyber Incident'],
  },
  {
    id: 'UC-06', title: 'Inter-Satellite Link Encryption', domain: 'Space Segment', priority: 'High',
    scenario: 'Satellites in a constellation communicate via optical or RF inter-satellite links (ISLs) for data relay and mesh networking. These crosslinks carry mission data, telemetry, and potentially command forwarding. Without encryption and authentication, ISLs are vulnerable to interception and manipulation.',
    impact: ['Mission data exposed to interception on unencrypted crosslinks', 'Man-in-the-middle manipulation of inter-satellite command forwarding', 'Mesh routing exploitation enabling traffic redirection through compromised nodes', 'Constellation integrity degradation through unauthenticated link participation'],
    response: ['Crosslink encryption using lightweight authenticated encryption suited for space-constrained processors', 'Key exchange protocols optimised for ISL latency and bandwidth characteristics', 'Mutual authentication between constellation nodes before link establishment', 'Per-link ephemeral session keys providing forward secrecy'],
    mechanisms: ['AES-256-GCM authenticated encryption for crosslink data protection', 'Lightweight key exchange protocol optimised for space segment constraints', 'Pre-positioned keying material supplemented by in-orbit key agreement', 'Per-link session keys with configurable refresh intervals', 'Link authentication preventing rogue node mesh participation', 'Bandwidth-efficient cryptographic overhead for constrained ISL channels', 'PQC-ready key exchange for long-duration constellation operations'],
    modules: ['Orbital Security Module', 'Post-Quantum Cryptographic Core', 'Sovereign Key Management'],
    deploymentFit: 'Space segment security module deployed on-board constellation assets. Key management infrastructure in sovereign on-premises ground facilities.',
    evidence: ['ISL encryption performance benchmarked on representative space-grade processors', 'Key exchange protocol validated for space-specific latency and link availability patterns', 'Interoperability testing across heterogeneous constellation node types', 'Forward secrecy verification through key compromise simulation'],
    relatedReading: ['Post-Quantum Cryptographic Architecture', 'Constellation-Wide Attack Containment', 'TT&C Command Spoofing Prevention'],
  },
  {
    id: 'UC-07', title: 'Emergency Sovereign Lockdown Mode', domain: 'Space Segment', priority: 'Mission Critical',
    scenario: 'A confirmed or suspected compromise triggers the need for immediate sovereign lockdown of satellite assets. The operator must freeze all command acceptance, revoke potentially compromised keys, and transition to a recovery posture — all while maintaining basic spacecraft safety functions.',
    impact: ['Continued acceptance of potentially compromised commands risks further damage', 'Delay in lockdown extends adversary dwell time and operational impact', 'Recovery without pre-planned procedures risks spacecraft loss', 'Multi-stakeholder coordination complexity during crisis response'],
    response: ['Sovereign control enables immediate command freeze via authenticated emergency protocol', 'Key revocation propagated to affected assets via priority authenticated channel', 'Pre-defined recovery path with staged re-authentication and re-keying procedures', 'Spacecraft safety functions maintained independently of command channel lockdown'],
    mechanisms: ['Emergency lockdown command with highest-priority authentication and dual-operator authorisation', 'Immediate key revocation for compromised key sets', 'Command acceptance freeze with configurable scope (full, partial, mission-specific)', 'Independent safe-mode operation maintaining orbital station-keeping and telemetry', 'Staged recovery protocol: verify, re-authenticate, re-key, resume', 'Out-of-band recovery channel for scenarios where primary command path is compromised', 'Post-incident forensic data preservation during lockdown'],
    modules: ['Sovereign Key Management', 'Orbital Security Module', 'Threat Intelligence & Monitoring', 'Ground Station Zero-Trust'],
    deploymentFit: 'Sovereign on-premises with dedicated emergency operations centre integration. Classified enclave for key revocation infrastructure.',
    evidence: ['Emergency lockdown procedures tested through regular tabletop and live exercises', 'Recovery path validated including full re-keying scenario timing', 'Command freeze response latency measured and documented', 'Forensic data preservation capability verified during exercises'],
    relatedReading: ['Sovereign Trust Model', 'Mission Continuity During Cyber Incident', 'Constellation-Wide Attack Containment', 'TT&C Command Spoofing Prevention'],
  },
  {
    id: 'UC-08', title: 'Telemetry Anomaly Detection', domain: 'Space Segment', priority: 'High',
    scenario: 'Subtle manipulation of telemetry data or gradual deviation in command patterns may indicate an ongoing compromise that evades binary detection rules. The operator requires continuous behavioural monitoring to identify anomalies before they escalate to mission-threatening events.',
    impact: ['Undetected telemetry manipulation masks adversary activity', 'Gradual command pattern changes go unnoticed until critical threshold breach', 'Delayed detection extends adversary dwell time and increases recovery cost', 'False situational awareness based on manipulated status reports'],
    response: ['Telemetry anomaly baselining establishes normal behavioural patterns per satellite and subsystem', 'Command pattern deviation detection identifies shifts in command frequency, type, or timing', 'Alerting integration with SOC and mission control systems for coordinated response', 'Contextual anomaly scoring reduces false positives through multi-parameter correlation'],
    mechanisms: ['Statistical baseline modelling of telemetry parameters per subsystem', 'Command pattern analysis detecting frequency, sequence, and timing deviations', 'Multi-parameter anomaly correlation reducing false positive rates', 'Configurable alert thresholds per mission risk profile', 'STIX/TAXII compatible threat intelligence feed integration', 'SOC integration via syslog, SIEM connectors, and REST API', 'Historical anomaly data retention for trend analysis and forensics', 'Machine-learning-ready data export for advanced detection pipeline integration'],
    modules: ['Threat Intelligence & Monitoring', 'Integration API Layer', 'Orbital Security Module'],
    deploymentFit: 'Hybrid deployment: monitoring components in approved environments, alerting and correlation in sovereign SOC infrastructure.',
    evidence: ['Detection capability validated against simulated anomaly injection scenarios', 'False positive rates measured and documented per anomaly category', 'Alert response procedures tested through integrated SOC exercises', 'Historical detection performance metrics maintained for continuous improvement'],
    relatedReading: ['Satellite Threat Landscape', 'System Architecture & Modules', 'Mission Continuity During Cyber Incident', 'TT&C Command Spoofing Prevention'],
  },
  {
    id: 'UC-09', title: 'Mission Continuity During Cyber Incident', domain: 'Lifecycle', priority: 'Mission Critical',
    scenario: 'An active cyber incident affects ground infrastructure, communication channels, or satellite subsystems. The mission must continue operating in a degraded but controlled mode while incident response proceeds. Unplanned system shutdown or panic responses risk greater damage than the incident itself.',
    impact: ['Uncontrolled shutdown during incident causes secondary damage or orbital risk', 'Loss of situational awareness during response delays recovery', 'Operator confusion without pre-defined degradation procedures', 'Extended mission downtime from unstructured recovery attempts'],
    response: ['Graceful degradation modes maintain essential satellite functions while isolating compromised components', 'Fail-safe configurations ensure spacecraft safety during command channel disruption', 'Pre-defined mission continuity procedures with clear escalation and decision criteria', 'Structured recovery sequencing from degraded to nominal operations'],
    mechanisms: ['Graduated degradation levels: nominal, elevated, restricted, safe-mode', 'Automatic fail-safe activation when command channel integrity cannot be verified', 'Essential function preservation: station-keeping, telemetry, and safety subsystems', 'Incident classification framework driving automated response selection', 'Communication redundancy across primary and backup command channels', 'Operator decision support with pre-computed response option matrices', 'Post-incident transition procedures from degraded to nominal operations', 'Lessons-learned capture framework for continuous procedure refinement'],
    modules: ['Orbital Security Module', 'Threat Intelligence & Monitoring', 'Ground Station Zero-Trust', 'Integration API Layer'],
    deploymentFit: 'All deployment models. Mission continuity procedures integrated into sovereign operational doctrine.',
    evidence: ['Mission continuity procedures validated through regular tabletop and simulation exercises', 'Degradation mode transitions tested in representative operational environments', 'Recovery timing documented and benchmarked against mission requirements', 'Coordination procedures validated with multi-stakeholder participation'],
    relatedReading: ['Sovereign Trust Model', 'Emergency Sovereign Lockdown Mode', 'Telemetry Anomaly Detection', 'Ground Station Compromise Mitigation'],
  },
  {
    id: 'UC-10', title: 'Classified Mission Segmentation', domain: 'Compliance', priority: 'High',
    scenario: 'A satellite platform carries multiple payloads or missions operating at different classification levels. Security architecture must enforce strict compartmentalisation ensuring that compromise or access at one classification level cannot expose data or control paths at a higher level.',
    impact: ['Cross-classification data leakage exposes higher-classification mission intelligence', 'Shared cryptographic domains create single points of failure across classification boundaries', 'Regulatory non-compliance resulting from inadequate compartmentalisation', 'Multi-tenant mission architectures require verifiable separation guarantees'],
    response: ['Compartmentalisation enforced through independent cryptographic domains per classification level', 'Separation of crypto domains with independent key material, algorithms, and management infrastructure', 'Multi-level security assurance through layered verification and cross-domain guards', 'Independent audit trails per classification compartment'],
    mechanisms: ['Independent cryptographic key hierarchies per classification domain', 'Hardware-enforced memory and processing isolation where supported', 'Cross-domain guard integration for controlled information release', 'Per-compartment audit logging with classification-appropriate retention', 'Independent key management ceremonies per classification level', 'Verification testing of compartment boundary integrity', 'Configuration management ensuring classification-appropriate algorithm selection'],
    modules: ['Sovereign Key Management', 'Post-Quantum Cryptographic Core', 'Orbital Security Module', 'Integration API Layer'],
    deploymentFit: 'Classified enclave deployment with physical and logical separation aligned to national classification handling requirements.',
    evidence: ['Compartment boundary testing through controlled cross-domain access attempts', 'Independent audit of classification domain separation mechanisms', 'Compliance mapping to national and allied classification handling frameworks', 'Regular verification of compartment integrity during operational lifecycle'],
    relatedReading: ['Sovereign Trust Model', 'System Architecture & Modules', 'Regulatory & NIS2 Compliance Support', 'Pre-Launch Secure Key Injection'],
  },
  {
    id: 'UC-11', title: 'Regulatory & NIS2 Compliance Support', domain: 'Compliance', priority: 'Foundational',
    scenario: 'Space infrastructure operators are increasingly subject to the EU NIS2 Directive and national implementing legislation classifying satellite services as essential or important entities. Operators must demonstrate risk management measures, incident reporting capability, and governance documentation to regulatory authorities.',
    impact: ['Non-compliance with NIS2 exposes operators to enforcement actions and penalties', 'Absent governance documentation fails regulatory audits', 'Incident reporting obligations require structured detection and response capabilities', 'Supply chain security requirements extend compliance scope to technology providers'],
    response: ['NIS2 alignment through structured risk management measures mapped to satellite-specific threat categories', 'Audit evidence generation including security event logs, configuration records, and incident response documentation', 'Governance documentation outputs supporting regulatory submissions and certification processes', 'Supply chain security measures providing evidence of technology provider security posture'],
    mechanisms: ['Risk management framework aligned with NIS2 Article 21 requirements', 'Structured incident detection and reporting pipeline meeting NIS2 notification timelines', 'Security event logging with configurable retention and export formats', 'Configuration management records supporting audit evidence requirements', 'Supply chain security documentation and vendor risk assessment outputs', 'Governance reporting templates aligned with national implementing legislation', 'Periodic security assessment outputs for regulatory submission'],
    modules: ['Threat Intelligence & Monitoring', 'Integration API Layer', 'Ground Station Zero-Trust'],
    deploymentFit: 'All deployment models. Compliance outputs generated regardless of sovereign, enclave, or hybrid configuration.',
    evidence: ['NIS2 compliance mapping document maintained and updated with regulatory guidance evolution', 'Audit evidence generation tested through mock regulatory audit exercises', 'Incident reporting pipeline validated against NIS2 notification timeline requirements', 'ISO 27001 certification (TUV SUD audited) provides foundational governance framework'],
    relatedReading: ['Satellite Threat Landscape', 'Sovereign Trust Model', 'Classified Mission Segmentation'],
  },
  {
    id: 'UC-12', title: 'Pre-Launch Secure Key Injection', domain: 'Lifecycle', priority: 'High',
    scenario: 'Before launch, mission cryptographic keys must be securely provisioned into satellite hardware. The key injection process spans manufacturing, integration, and testing phases — each introducing potential exposure or compromise opportunities. Post-launch key replacement for initial keying material is either impossible or severely constrained.',
    impact: ['Compromised pre-launch keys undermine entire mission cryptographic foundation', 'Manufacturing chain exposure creates long-lead-time supply chain risks', 'Inadequate key injection procedures produce undetectable vulnerabilities', 'Post-launch remediation of compromised initial keys is operationally costly'],
    response: ['Secure provisioning procedures with tamper-evident key injection into flight hardware', 'Manufacturing chain security considerations including facility access controls and personnel vetting', 'Key injection workflows with multi-party oversight, audit logging, and cryptographic verification', 'Pre-launch key verification confirming correct provisioning before irreversible launch commitment'],
    mechanisms: ['HSM-to-HSM key transfer protocols for manufacturing environment provisioning', 'Tamper-evident key injection hardware with physical security seals', 'Multi-party key injection ceremony with segregated duties', 'Cryptographic key verification (challenge-response) post-injection', 'Key material compartmentalisation during integration and testing phases', 'Manufacturing facility security assessment and access control requirements', 'Pre-launch key audit confirming complete provisioning across all subsystems', 'Emergency pre-launch re-keying procedures for suspected compromise scenarios'],
    modules: ['Sovereign Key Management', 'Integrity & Update Chain', 'Post-Quantum Cryptographic Core'],
    deploymentFit: 'Sovereign on-premises for key generation and injection infrastructure. Key injection ceremonies conducted in approved secure facilities.',
    evidence: ['Key injection procedures documented and audited as part of ISO 27001 information security management', 'Manufacturing chain security requirements specified in procurement documentation', 'Post-injection verification testing confirms correct key provisioning', 'Pre-launch audit trail reviewed and signed off before launch commit'],
    relatedReading: ['Sovereign Trust Model', 'Post-Quantum Cryptographic Architecture', 'Secure Firmware & OTA Update Protection', 'Classified Mission Segmentation'],
  },
]

export const useCaseCoverageMap = [
  { id: 'UC-01', title: 'TT&C Command Spoofing Prevention', domain: 'Space Segment', priority: 'Mission Critical', modules: 'Post-Quantum Cryptographic Core, Sovereign Key Management, Threat Intelligence & Monitoring' },
  { id: 'UC-02', title: 'Ground Station Compromise Mitigation', domain: 'Ground Segment', priority: 'Mission Critical', modules: 'Ground Station Zero-Trust, Sovereign Key Management, Threat Intelligence & Monitoring, Integration API Layer' },
  { id: 'UC-03', title: 'Quantum Decryption Future-Proofing', domain: 'Lifecycle', priority: 'High', modules: 'Post-Quantum Cryptographic Core, Sovereign Key Management, Orbital Security Module' },
  { id: 'UC-04', title: 'Secure Firmware & OTA Update Protection', domain: 'Lifecycle', priority: 'Mission Critical', modules: 'Integrity & Update Chain, Sovereign Key Management, Post-Quantum Cryptographic Core' },
  { id: 'UC-05', title: 'Constellation-Wide Attack Containment', domain: 'Space Segment', priority: 'Mission Critical', modules: 'Orbital Security Module, Sovereign Key Management, Threat Intelligence & Monitoring, Integration API Layer' },
  { id: 'UC-06', title: 'Inter-Satellite Link Encryption', domain: 'Space Segment', priority: 'High', modules: 'Orbital Security Module, Post-Quantum Cryptographic Core, Sovereign Key Management' },
  { id: 'UC-07', title: 'Emergency Sovereign Lockdown Mode', domain: 'Space Segment', priority: 'Mission Critical', modules: 'Sovereign Key Management, Orbital Security Module, Threat Intelligence & Monitoring, Ground Station Zero-Trust' },
  { id: 'UC-08', title: 'Telemetry Anomaly Detection', domain: 'Space Segment', priority: 'High', modules: 'Threat Intelligence & Monitoring, Integration API Layer, Orbital Security Module' },
  { id: 'UC-09', title: 'Mission Continuity During Cyber Incident', domain: 'Lifecycle', priority: 'Mission Critical', modules: 'Orbital Security Module, Threat Intelligence & Monitoring, Ground Station Zero-Trust, Integration API Layer' },
  { id: 'UC-10', title: 'Classified Mission Segmentation', domain: 'Compliance', priority: 'High', modules: 'Sovereign Key Management, Post-Quantum Cryptographic Core, Orbital Security Module, Integration API Layer' },
  { id: 'UC-11', title: 'Regulatory & NIS2 Compliance Support', domain: 'Compliance', priority: 'Foundational', modules: 'Threat Intelligence & Monitoring, Integration API Layer, Ground Station Zero-Trust' },
  { id: 'UC-12', title: 'Pre-Launch Secure Key Injection', domain: 'Lifecycle', priority: 'High', modules: 'Sovereign Key Management, Integrity & Update Chain, Post-Quantum Cryptographic Core' },
]

export const architectureOverview = {
  title: 'Modular Security Architecture',
  description: 'SecureSat Guardian comprises purpose-built security modules designed for independent operation and seamless composition. Each module addresses a specific satellite security domain while maintaining interoperability across the platform.',
  layers: [
    { name: 'Space Segment', modules: ['TT&C Encryption Engine', 'Command Authentication Module', 'Key Management Subsystem'] },
    { name: 'Link Segment', modules: ['Crypto Agility Framework', 'Secure Boot & Firmware Guard', 'Ground Station Security Gateway'] },
    { name: 'Ground Segment', modules: ['Telemetry Anomaly Engine', 'Constellation Manager', 'Integration API Gateway'] },
    { name: 'Cross-Cutting', modules: ['Deployment Orchestrator'] },
  ],
}

export const securityModules = [
  { name: 'TT&C Encryption Engine', description: 'Provides authenticated encryption for all telemetry, tracking, and command channels. Supports AES-256-GCM with PQC hybrid keying.' },
  { name: 'Command Authentication Module', description: 'Multi-factor command verification with sequence numbering, timestamp validation, and cryptographic authentication codes.' },
  { name: 'Key Management Subsystem', description: 'HSM-backed key generation, injection, storage, rotation, and revocation. Supports FIPS 140-3 Level 3 and Common Criteria evaluated modules.' },
  { name: 'Crypto Agility Framework', description: 'Algorithm abstraction layer enabling hot-swappable cryptographic primitives. Supports hybrid classical/PQC modes and graceful transitions.' },
  { name: 'Secure Boot & Firmware Guard', description: 'Cryptographic verification of boot chain integrity. Signed firmware updates with rollback protection and tamper detection.' },
  { name: 'Ground Station Security Gateway', description: 'Zero-trust access control for ground segment interfaces. Mutual TLS authentication, network segmentation, and audit logging.' },
  { name: 'Telemetry Anomaly Engine', description: 'Behavioural baseline monitoring with real-time anomaly detection. Alerts on command pattern deviations, signal interference, and timing anomalies.' },
  { name: 'Constellation Manager', description: 'Secure inter-satellite link management for LEO/MEO/GEO constellations. Mesh key distribution and authenticated routing.' },
  { name: 'Integration API Gateway', description: 'RESTful and gRPC interfaces for mission control, SOC, and C2 system integration. STIX/TAXII compatible threat intelligence feeds.' },
  { name: 'Deployment Orchestrator', description: 'Configuration management for on-premises, classified enclave, and hybrid deployments. Infrastructure-as-code templates for reproducible installations.' },
]

export const dataFlows = [
  {
    name: 'Uplink (Command)',
    steps: ['Ground operator authenticates via MFA', 'Command encrypted with session key', 'Sequence numbered + timestamped', 'Satellite verifies auth code before execution'],
  },
  {
    name: 'Downlink (Telemetry)',
    steps: ['Telemetry encrypted at source', 'Integrity-protected with MAC', 'Ground station decrypts and verifies', 'Anomaly engine analyses patterns'],
  },
  {
    name: 'Inter-Satellite',
    steps: ['Mutual authentication between nodes', 'Ephemeral session keys per link', 'Mesh routing with authenticated paths', 'Key refresh on configurable intervals'],
  },
]

export const threatLandscape = [
  { type: 'Signal Jamming & Interference', severity: 'High', description: 'Deliberate RF interference targeting uplink/downlink frequencies to deny satellite communications. Ranges from localised tactical jamming to wide-area strategic denial.', mitigation: 'Frequency hopping, spread spectrum techniques, and adaptive link management integrated with anomaly detection.' },
  { type: 'Command Spoofing', severity: 'Critical', description: 'Injection of fabricated commands into the TT&C uplink channel, attempting to take unauthorised control of satellite manoeuvres, payload operations, or decommissioning sequences.', mitigation: 'Cryptographic command authentication, sequence numbering, timestamp validation, and multi-party authorisation for critical commands.' },
  { type: 'Replay Attacks', severity: 'High', description: 'Capture and retransmission of legitimate command sequences to trigger unintended satellite actions. Particularly dangerous for manoeuvre commands and payload activation sequences.', mitigation: 'Monotonic sequence counters, time-window validation, and nonce-based freshness guarantees on every authenticated command.' },
  { type: 'Signals Intelligence (SIGINT)', severity: 'High', description: 'Passive interception of telemetry downlinks and command uplinks for intelligence gathering. \'Harvest now, decrypt later\' strategies pose long-term risks to mission confidentiality.', mitigation: 'End-to-end encryption with post-quantum hybrid modes. Forward secrecy through ephemeral keying.' },
  { type: 'Cyber-Physical Attacks', severity: 'Critical', description: 'Exploitation of software vulnerabilities in satellite bus computers, payload processors, or ground station systems to achieve persistent access and control.', mitigation: 'Secure boot chain, signed firmware updates, memory-safe software practices, and hardware-rooted trust anchors.' },
  { type: 'Supply Chain Compromise', severity: 'High', description: 'Insertion of malicious hardware or software components during satellite manufacture, integration, or ground system deployment. Dormant implants activated post-launch.', mitigation: 'Hardware bill-of-materials verification, firmware attestation, and cryptographic supply chain integrity measures.' },
  { type: 'Ground Station Exploitation', severity: 'Critical', description: 'Targeting ground station networks, mission control systems, and operator workstations as an indirect path to satellite control. Often the most accessible attack surface.', mitigation: 'Zero-trust ground station architecture, network segmentation, mutual authentication, and continuous monitoring.' },
  { type: 'Quantum Computing Threats', severity: 'Emerging', description: 'Future quantum computers capable of breaking RSA and ECC asymmetric cryptography. Satellite missions launching today will operate in a post-quantum threat environment.', mitigation: 'Hybrid PQC/classical cryptographic modes with crypto agility framework. Algorithm-agnostic key management subsystem.' },
]

export const operationalConstraints = [
  { name: 'Latency', description: 'GEO round-trip delays of ~600ms require asynchronous security protocols and pre-positioned keying material.' },
  { name: 'Bandwidth', description: 'TT&C channels operate at kilobits-per-second, demanding minimal cryptographic overhead and compact message formats.' },
  { name: 'Radiation', description: 'Space-grade processors are radiation-hardened with limited computational capacity, constraining algorithm selection.' },
  { name: 'Mission Duration', description: '15-25 year operational lifetimes require cryptographic agility to survive multiple generations of attack evolution.' },
]

export const sovereignTrust = {
  title: 'Sovereignty by Architecture, Not by Promise',
  description: 'SecureSat Guardian is designed so that cryptographic trust anchors, key material, and security-critical decisions remain under the exclusive control of the operating nation or organisation. No vendor backdoors. No shared tenancy. No offshore dependencies.',
  keyCustody: {
    title: 'Sovereign Key Management',
    description: 'Cryptographic keys are the root of trust for every satellite mission. SecureSat Guardian\'s key management subsystem ensures that all key material — generation, storage, distribution, rotation, and destruction — occurs within sovereign-controlled infrastructure.',
    detail: 'Hardware Security Modules (HSMs) provide tamper-resistant key storage with FIPS 140-3 Level 3 assurance. Key injection into satellite payloads follows a multi-party ceremony protocol with full audit trail.',
    features: ['HSM-backed key generation with true random number sources', 'Multi-party key injection ceremonies with audit logging', 'Automated key rotation with configurable lifecycle policies', 'Emergency key revocation with immediate satellite notification', 'Escrow and recovery procedures under dual-control authorisation'],
    lifecycle: [
      { phase: 'Key Generation', description: 'TRNG-seeded generation within HSM boundary. Exportable only in encrypted form under transport keys.' },
      { phase: 'Key Injection', description: 'Secure loading of mission keys into satellite payload via tamper-evident process with multi-party oversight.' },
      { phase: 'Key Distribution', description: 'Encrypted key transport to ground stations and constellation nodes via authenticated channels with PQC protection.' },
      { phase: 'Key Rotation', description: 'Scheduled and event-triggered rotation with zero-downtime transition. Old keys archived under destruction policy.' },
      { phase: 'Key Revocation', description: 'Emergency revocation propagated via authenticated priority channel. Configurable revocation latency targets.' },
    ],
  },
  deploymentModels: [
    { name: 'Sovereign On-Premises', description: 'Full platform deployment within national data centres or military installations. Air-gapped operation supported. No external dependencies.' },
    { name: 'Classified Enclave', description: 'Deployment within classified computing environments meeting SECRET and above handling requirements. Cross-domain guard integration.' },
    { name: 'Hybrid Deployment', description: 'Split deployment with classified key management on-premises and monitoring components in approved cloud environments. Clear trust boundary definition.' },
    { name: 'Coalition Operations', description: 'Multi-national deployment supporting allied operations with cryptographic domain separation between partner nations.' },
    { name: 'Ground Station Distributed', description: 'Distributed deployment across geographically separated ground stations with secure inter-site synchronisation.' },
    { name: 'Managed Sovereign', description: 'Vendor-supported deployment where operational control and key custody remain with the sovereign operator. Support under NDA.' },
  ],
}

export const assurancePoints = [
  'Systematic threat modelling aligned with space-specific attack taxonomies',
  'Continuous security testing with red-team readiness methodology',
  'Cryptographic agility enabling algorithm replacement without mission interruption',
  'Compliance alignment with ISO 27001, Common Criteria frameworks, and NATO standards',
  'Hardware security module integration for sovereign key custody',
  'Radiation-tolerant deployment considerations for space-grade hardware',
  'Bandwidth and latency optimisation for constrained orbital links',
  'Secure boot chain verification preventing firmware supply-chain attacks',
]

export const resources = [
  { title: 'SecureSat Guardian Technical Whitepaper — Sovereign Satellite Cybersecurity Architecture', description: 'Flagship technical reference covering threat models, hybrid post-quantum cryptographic architecture, TT&C command authentication protocols, ground zero-trust, constellation containment, formal security proofs, NIS2 compliance mapping, and red-team scenario modelling.', pages: '~50 pages', classification: 'Public / Unclassified', audience: ['defence', 'operator', 'integrator'], type: 'Whitepapers' },
  { title: 'SecureSat Guardian — Operational Use Cases Overview', description: 'Summary of 12 operational use cases covering space segment protection, ground station security, mission lifecycle integrity, and regulatory compliance. Includes coverage quadrant mapping.', pages: '1 page', classification: 'Public / Unclassified', audience: ['defence', 'operator', 'integrator'], type: 'Briefs' },
  { title: 'SecureSat Guardian Capability Statement', description: 'Executive summary of SecureSat Guardian capabilities, deployment models, and credibility indicators. Suitable for procurement decision-makers.', pages: '2 pages', classification: 'Public / Unclassified', audience: ['defence', 'operator', 'integrator'], type: 'Briefs' },
  { title: 'SecureSat Guardian Technical Brief', description: 'Detailed technical architecture overview including cryptographic suite, key management flows, TT&C security protocols, integration points, and compliance alignment.', pages: '6-10 pages', classification: 'Public / Unclassified', audience: ['operator', 'integrator'], type: 'Datasheets' },
  { title: 'Satellite Threat Landscape Brief', description: 'Threat taxonomy covering signal jamming, command spoofing, supply chain attacks, and quantum threats. Mapped to SecureSat Guardian mitigation capabilities.', pages: '4-6 pages', classification: 'Public / Unclassified', audience: ['defence', 'operator'], type: 'Briefs' },
]

export const faq = [
  { question: 'How does SecureSat Guardian authenticate commands on the TT&C uplink?', answer: 'Commands are cryptographically signed using per-satellite key material stored in HSM-backed infrastructure. Each command includes a monotonic sequence number and timestamp, preventing replay attacks. The satellite independently verifies the authentication code before executing any command.' },
  { question: 'What happens if a ground station is compromised?', answer: 'SecureSat Guardian implements zero-trust ground station architecture with network segmentation and least privilege access. The satellite performs independent cryptographic verification of all commands regardless of the originating ground station\'s trust status. Per-station key isolation limits the blast radius of any single compromise.' },
  { question: 'How does the platform address quantum computing threats to satellite encryption?', answer: 'The platform operates in hybrid cryptographic mode, combining classical algorithms with NIST-selected post-quantum candidates. A crypto agility framework enables algorithm replacement without firmware updates, allowing missions to transition to new algorithms as the quantum threat materialises over the satellite\'s operational lifetime.' },
  { question: 'Can SecureSat Guardian protect inter-satellite links in a constellation?', answer: 'Yes. The platform provides authenticated encryption for inter-satellite crosslinks using lightweight protocols optimised for space-segment constraints. Each link uses ephemeral session keys with configurable refresh intervals. Per-satellite key isolation ensures that compromise of one node does not expose crosslink keys of others.' },
  { question: 'How does the platform support NIS2 compliance for satellite operators?', answer: 'SecureSat Guardian provides structured risk management measures, security event logging, incident detection and reporting pipelines, and governance documentation outputs aligned with NIS2 Article 21 requirements. These capabilities support regulatory submissions and audit evidence generation for national implementing legislation.' },
  { question: 'What deployment models are available for classified missions?', answer: 'The platform supports sovereign on-premises deployment, classified enclave operation (SECRET and above), and hybrid configurations with clear trust boundary definitions. All deployment models maintain sovereign key custody with no vendor access to cryptographic material. Multi-classification compartmentalisation is supported through independent cryptographic domains.' },
]

export const aboutInfo = {
  title: 'SecureSat Guardian',
  description: 'A sovereign-grade satellite cybersecurity platform designed for defence ministries, government space agencies, and strategic satellite operators who require the highest assurance for command and communications security.',
  purpose: {
    title: 'Purpose-Built for Satellite Security',
    paragraphs: [
      'SecureSat Guardian exists because satellite missions operate in an increasingly contested domain. The convergence of sophisticated state-level cyber capabilities, commercial off-the-shelf satellite components, and the emergence of quantum computing creates a threat environment that demands purpose-built, sovereign-controlled security.',
      'Unlike general-purpose cybersecurity platforms adapted for space, SecureSat Guardian is architected from the ground up for the unique constraints and requirements of satellite TT&C, SATCOM, and payload data protection. Every design decision reflects the realities of orbital operations: constrained bandwidth, radiation-hardened processors, multi-decade mission durations, and the impossibility of physical access post-launch.',
      'The platform provides end-to-end security across the ground-to-orbit link, covering command authentication, telemetry integrity, key management, secure firmware updates, and anomaly detection — all under sovereign operator control.',
    ],
  },
  pillars: [
    { title: 'Defence-Aligned', description: 'Designed for classified mission environments. Aligned with NATO, EU, and national security standards.' },
    { title: 'Sovereign by Design', description: 'No shared infrastructure. No vendor key access. Full sovereignty over cryptographic trust anchors.' },
    { title: 'Constellation-Ready', description: 'Scalable from single GEO assets to large LEO constellations with mesh security architecture.' },
    { title: 'Quantum-Prepared', description: 'Hybrid PQC/classical modes with crypto agility for multi-decade mission protection.' },
  ],
  developer: {
    name: 'Decent Cybersecurity',
    description: 'SecureSat Guardian is developed by Decent Cybersecurity, a security engineering company focused on sovereign cybersecurity solutions for defence, aerospace, and critical infrastructure.',
    detail: 'Decent Cybersecurity holds industrial security clearances at NATO and EU SECRET levels through the National Security Authority of Slovakia. The company maintains ISO 9001 and ISO 27001 certifications audited by TUV SUD.',
    esaDetail: 'As an ESA registered entity, Decent Cybersecurity participates in EU-funded secure space communications research and contributes to the development of next-generation satellite security architectures.',
    certifications: [
      { label: 'NATO SECRET', type: 'Industrial certificate' },
      { label: 'EU SECRET', type: 'Industrial certificate' },
      { label: 'ISO 9001', type: 'TUV SUD audited' },
      { label: 'ISO 27001', type: 'TUV SUD audited' },
      { label: 'ESA Registered', type: 'Entity registration' },
      { label: 'EU Research', type: 'Funded programme participation' },
    ],
  },
  contact: { email: 'business@decentcybersecurity.eu', website: 'decentcybersecurity.eu' },
}

export const comparisonData = {
  title: 'Defence-Grade Satellite Security',
  subtitle: 'A comprehensive platform addressing the full spectrum of satellite cybersecurity requirements — from ground-to-orbit encryption to post-quantum readiness.',
  features: [
    { feature: 'TT&C Command Authentication', securesat: true, generic: false, notes: 'Per-satellite key material with dual-operator approval' },
    { feature: 'Post-Quantum Cryptography', securesat: true, generic: false, notes: 'Hybrid ML-KEM + ECDH, ML-DSA + ECDSA' },
    { feature: 'Sovereign Key Custody', securesat: true, generic: false, notes: 'HSM-backed, no vendor access' },
    { feature: 'Constellation Containment', securesat: true, generic: false, notes: 'Per-satellite key isolation, automated node isolation' },
    { feature: 'Inter-Satellite Link Encryption', securesat: true, generic: false, notes: 'AES-256-GCM with ephemeral session keys' },
    { feature: 'Secure Boot & Firmware Guard', securesat: true, generic: 'partial', notes: 'Hardware-rooted chain of trust with anti-rollback' },
    { feature: 'Zero-Trust Ground Station', securesat: true, generic: false, notes: 'Mutual TLS, micro-segmentation, continuous monitoring' },
    { feature: 'Telemetry Anomaly Detection', securesat: true, generic: 'partial', notes: 'Behavioural baselining with SOC integration' },
    { feature: 'Emergency Lockdown Mode', securesat: true, generic: false, notes: 'Sovereign command freeze with staged recovery' },
    { feature: 'NIS2 Compliance Support', securesat: true, generic: 'partial', notes: 'Structured evidence generation and reporting' },
    { feature: 'Classified Enclave Deployment', securesat: true, generic: false, notes: 'SECRET and above with compartmentalisation' },
    { feature: 'Crypto Agility Framework', securesat: true, generic: false, notes: 'Hot-swap algorithms without firmware update' },
    { feature: 'Space-Grade Optimisation', securesat: true, generic: false, notes: 'Bandwidth, latency, and radiation constraints' },
    { feature: 'Coalition Operations Support', securesat: true, generic: false, notes: 'Multi-national crypto domain separation' },
  ],
}

export const whitepaper = {
  title: 'Read the Technical Whitepaper',
  description: '50-page technical reference: threat models, cryptographic architecture, protocol specifications, formal security proofs, and NIS2 compliance mapping.',
  label: 'New Publication',
}
