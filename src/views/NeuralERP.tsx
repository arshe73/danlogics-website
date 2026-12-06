import React from 'react';
import { CaseStudyLayout } from '@/components/layout/CaseStudyLayout';

const data = {
  category: 'Intelligent Automation',
  title: 'Neural ERP Architecture',
  subtitle: 'Rebuilding the operational backbone of a Nordic logistics enterprise with AI-powered process orchestration and real-time global visibility.',
  heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1600',
  client: 'Nordic Logistics Group',
  industry: 'Logistics & Supply Chain',
  timeline: '14 months',
  teamSize: '12 engineers',
  overview:
    'Nordic Logistics Group operates across 12 countries, moving over 2 million freight units annually. Their legacy ERP — a patchwork of on-premise systems built over 15 years — had become the single largest bottleneck to growth. Manual coordination between subsidiaries, siloed data warehouses, and fragile integrations with carrier APIs caused constant delays, cost overruns, and leadership had no unified operational picture. Danlogics was engaged to design and deliver a next-generation ERP architecture capable of real-time intelligence, multi-subsidiary orchestration, and autonomous process execution at scale.',
  challenge:
    'The existing system architecture was incompatible with modern operational demands. Data lived in isolated silos across 12 country offices, each with divergent processes and local customizations. Integration failures cost the business an estimated €2.4M annually in manual reconciliation and delayed shipments.',
  challengePoints: [
    'Fragmented legacy ERP with 15+ years of technical debt across 12 subsidiaries',
    'No real-time visibility into cross-border shipment status or freight positioning',
    'Manual data reconciliation consuming 40+ hours per week per operational team',
    'Carrier API integrations built on brittle point-to-point connections with no retry logic',
    'Zero unified reporting — leadership decisions were made on data that was 24-72 hours stale',
    'Compliance reporting for EU customs requirements was entirely manual and error-prone',
  ],
  solution:
    'We designed and engineered a neural ERP architecture built on an event-driven microservices foundation, with a central AI orchestration layer capable of autonomous decision-making across all operational domains — freight, customs, carrier coordination, and financial reconciliation.',
  solutionPoints: [
    'Event-driven microservices core replacing all monolithic ERP modules',
    'AI-powered process orchestration engine with predictive exception management',
    'Unified data platform with real-time streaming from all 12 country offices',
    'Intelligent carrier API gateway with auto-retry, rate limiting, and failover',
    'Natural language operational dashboard providing C-suite visibility in real time',
    'Automated EU customs compliance reporting with zero manual intervention',
    'Machine learning models trained on 8 years of freight data to optimize routing and cost',
  ],
  phases: [
    {
      number: '01',
      title: 'Systems Archaeology',
      description:
        'We spent six weeks conducting deep technical discovery — mapping every data flow, integration point, and process dependency across all 12 country offices. We interviewed 47 operational stakeholders, analyzed 8 years of ERP transaction logs, and produced a complete architectural topology of the existing system including all hidden dependencies that would affect migration sequencing.',
    },
    {
      number: '02',
      title: 'Architecture Design',
      description:
        'Our architecture team designed a domain-driven microservices topology aligned with core logistics operations: freight management, carrier orchestration, customs compliance, financial reconciliation, and executive reporting. Each domain was designed as an autonomous bounded context with its own data store, event bus subscriptions, and API contracts. The AI orchestration layer was designed as a stateful workflow engine capable of multi-step autonomous resolution of operational exceptions.',
    },
    {
      number: '03',
      title: 'Parallel Engineering',
      description:
        'We ran six parallel engineering tracks simultaneously — one per core domain — using event sourcing to ensure zero data loss during the phased migration. The AI model team trained on historical freight and carrier data in parallel with platform engineering, ensuring the predictive models were ready for production at system launch. All carrier API integrations were rebuilt as managed connectors with circuit breakers, retry queues, and full observability.',
    },
    {
      number: '04',
      title: 'Phased Rollout',
      description:
        'We executed a blue-green migration strategy, standing up the new ERP in parallel with the legacy system across all 12 country offices over eight weeks. Traffic was progressively shifted to the new platform — 10%, 25%, 50%, 75%, 100% — with automatic rollback triggers if error rates exceeded defined thresholds. All 12 offices were fully migrated within the planned window with zero production incidents.',
    },
    {
      number: '05',
      title: 'Intelligence Activation',
      description:
        'With live data flowing through the new platform, we activated the AI orchestration layer and deployed predictive routing models. The natural language executive dashboard was launched with custom KPI definitions agreed with the leadership team. Automated customs compliance reporting was handed over to operations teams with full audit trails and exception workflows for edge cases requiring human review.',
    },
  ],
  metrics: [
    { value: '40%', label: 'Processing Efficiency Gain' },
    { value: '12', label: 'Countries Unified' },
    { value: '€2.4M', label: 'Annual Cost Recovery' },
    { value: '99.98%', label: 'System Uptime' },
  ],
  technologies: [
    'Apache Kafka', 'Kubernetes', 'PostgreSQL', 'TimescaleDB', 'Python', 'FastAPI',
    'React', 'TypeScript', 'Terraform', 'AWS', 'Redis', 'Elasticsearch',
    'GPT-4 API', 'dbt', 'Apache Airflow', 'Grafana',
  ],
  outcome:
    'Twelve months post-launch, Nordic Logistics Group reported a 40% improvement in freight processing throughput, complete elimination of the legacy manual reconciliation backlog, and real-time operational visibility for the first time in the organization\'s history. The AI orchestration engine autonomously resolves 94% of carrier exceptions without human intervention, saving an estimated 1,800 operational hours per month across the group. Leadership now operates from a single, live intelligence dashboard updated in under 3 seconds. The platform has become the competitive foundation for the client\'s expansion into three additional European markets planned for 2026.',
  testimonial: {
    quote:
      'Danlogics did not just replace our ERP — they gave us an entirely new operational foundation. For the first time, we can see the entire business in real time, and our teams have been freed from manual work they have been doing for years. The ROI was evident within the first quarter.',
    author: 'Chief Operating Officer',
    role: 'Nordic Logistics Group',
  },
  nextCase: {
    title: 'Connected Infrastructure Hub',
    href: '/case-studies/connected-infrastructure-hub',
  },
};

export default function NeuralERPPage() {
  return <CaseStudyLayout data={data} />;
}
