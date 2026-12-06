import React from 'react';
import { CaseStudyLayout } from '@/components/layout/CaseStudyLayout';

const data = {
  category: 'Hardware Innovation',
  title: 'Connected Infrastructure Hub',
  subtitle: 'Engineering a zero-downtime industrial automation platform that bridges physical production assets with enterprise cloud intelligence.',
  heroImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600',
  client: 'Scandinavian Manufacturing Corp',
  industry: 'Industrial Manufacturing',
  timeline: '18 months',
  teamSize: '16 engineers',
  overview:
    'Scandinavian Manufacturing Corp operates three production facilities producing precision industrial components for the automotive and aerospace sectors. Despite significant investment in production machinery, their operational technology infrastructure — PLCs, SCADA systems, and floor sensors — remained entirely disconnected from enterprise business systems. Machine failures were reactive rather than predictive. Production scheduling was based on weekly spreadsheet updates rather than real-time throughput data. Danlogics was engaged to design and deliver an enterprise-grade connected infrastructure platform that would unify physical production data with cloud intelligence, enabling autonomous monitoring, predictive maintenance, and real-time production optimization.',
  challenge:
    'The production facilities operated with a fundamental technology disconnect: hundreds of valuable physical sensors and PLCs generated enormous amounts of operational data that was never captured, analyzed, or acted upon in real time. The cost of this disconnection was measured in unplanned downtime, reactive maintenance scheduling, and production scheduling that lagged reality by days.',
  challengePoints: [
    'Complete operational technology (OT) and information technology (IT) divide with no data bridge',
    '340+ industrial sensors generating data never captured beyond local PLC buffers',
    'Average unplanned downtime of 6.2 hours per week per production line due to reactive maintenance',
    'No predictive maintenance capability — component failures discovered only at point of failure',
    'Production scheduling built on weekly manual data exports, never reflecting real floor reality',
    'Zero-trust security requirements for critical infrastructure presented significant integration complexity',
    'Legacy PLC firmware versions with no native network connectivity required custom hardware bridging',
  ],
  solution:
    'We engineered a layered Connected Infrastructure Hub — a purpose-built OT/IT convergence platform combining custom hardware edge nodes, a secure industrial IoT gateway network, and a cloud-native analytics platform with embedded AI for predictive maintenance and autonomous production optimization.',
  solutionPoints: [
    'Custom hardware edge nodes deployed at each PLC cluster, capturing and normalizing sensor data in real time',
    'Industrial IoT gateway network with zero-trust security architecture and end-to-end encryption',
    'Cloud-native time-series data platform processing 2.4 million data points per minute',
    'Machine learning models for predictive maintenance trained on 5 years of failure history',
    'Real-time production digital twin providing live floor visibility across all three facilities',
    'Autonomous alerting and escalation workflows for critical equipment threshold violations',
    'ERP integration layer synchronizing real-time production data with business planning systems',
    'Over-the-air firmware management for all deployed edge hardware nodes',
  ],
  phases: [
    {
      number: '01',
      title: 'Infrastructure Survey',
      description:
        'Our hardware engineering team spent four weeks conducting a comprehensive survey of all three production facilities — cataloguing every PLC, sensor type, communication protocol (Modbus, OPC-UA, PROFIBUS, Ethernet/IP), and firmware version. We mapped physical network topology, identified security perimeter requirements with the client\'s IT security team, and designed the hardware deployment architecture before writing a single line of code.',
    },
    {
      number: '02',
      title: 'Edge Hardware Engineering',
      description:
        'We designed and manufactured 47 custom edge computation nodes — industrial-grade hardware units rated for production floor environments (IP67 enclosure, -20°C to 70°C operating range). Each node includes a multi-protocol industrial communication module capable of interfacing with Modbus RTU, OPC-UA, and Ethernet/IP simultaneously, a local ARM processor for data normalization and edge filtering, and encrypted cellular/LAN connectivity to the cloud gateway with automatic failover.',
    },
    {
      number: '03',
      title: 'Secure Gateway Architecture',
      description:
        'We built a purpose-designed zero-trust industrial IoT gateway using a micro-segmented network architecture. All communication between edge nodes and cloud systems passes through authenticated, encrypted tunnels. No direct inbound connectivity to the production network is permitted. All data flows are unidirectional from OT to IT. The gateway implements hardware-level attestation for all edge node identities, ensuring no unauthorized device can inject data into the platform.',
    },
    {
      number: '04',
      title: 'Cloud Platform Engineering',
      description:
        'The cloud platform was built on a time-series data architecture optimized for high-frequency sensor ingestion. At peak load, the platform ingests and processes 2.4M data points per minute with sub-100ms end-to-end latency from sensor to dashboard. The production digital twin engine maintains a real-time representation of floor state across all three facilities. The predictive maintenance ML models were trained on 5 years of historical maintenance records and sensor data, achieving 91% accuracy in predicting component failures 72 hours in advance.',
    },
    {
      number: '05',
      title: 'Integration & Commissioning',
      description:
        'Edge nodes were deployed to production facilities over a six-week rolling commissioning period, with each node tested in isolation before integration into the live platform. ERP integration was delivered via a bi-directional API layer synchronizing production actuals, maintenance schedules, and inventory consumption with the client\'s SAP environment in real time. Full commissioning across all three facilities was completed 3 weeks ahead of the contracted schedule.',
    },
  ],
  metrics: [
    { value: '100%', label: 'Automated Uptime Monitoring' },
    { value: '91%', label: 'Predictive Maintenance Accuracy' },
    { value: '€1.8M', label: 'Downtime Cost Eliminated' },
    { value: '2.4M', label: 'Data Points per Minute' },
  ],
  technologies: [
    'Custom ARM Hardware', 'OPC-UA', 'Modbus RTU', 'MQTT', 'Apache Kafka',
    'InfluxDB', 'TimescaleDB', 'Kubernetes', 'Rust', 'Python', 'TensorFlow',
    'Grafana', 'Terraform', 'AWS IoT Core', 'SAP Integration Suite', 'Go',
  ],
  outcome:
    'Following full platform deployment, Scandinavian Manufacturing Corp reported the complete elimination of unplanned production downtime caused by equipment failure — a direct result of the predictive maintenance system providing 72-hour advance warning on 94% of component degradation events. Maintenance costs fell 34% as reactive replacement was replaced by planned, schedule-optimized maintenance windows. Production scheduling accuracy improved from 68% to 97% as schedulers now operate from real-time production actuals rather than weekly manual exports. The Connected Infrastructure Hub has become the foundation for the client\'s Industry 4.0 transformation roadmap, with two additional facilities planned for integration in 2026.',
  testimonial: {
    quote:
      'We have been talking about connecting our production floor to our business systems for eight years. Danlogics made it a reality in 18 months. The predictive maintenance capability alone has paid for the entire project multiple times over. Our production teams now operate with a level of visibility they have never had before.',
    author: 'VP of Operations',
    role: 'Scandinavian Manufacturing Corp',
  },
  nextCase: {
    title: 'Global SaaS Foundation',
    href: '/case-studies/global-saas-foundation',
  },
};

export default function ConnectedInfrastructurePage() {
  return <CaseStudyLayout data={data} />;
}
