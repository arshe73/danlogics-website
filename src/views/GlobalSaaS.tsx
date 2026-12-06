import React from 'react';
import { CaseStudyLayout } from '@/components/layout/CaseStudyLayout';

const data = {
  category: 'Scalable Software',
  title: 'Global SaaS Foundation',
  subtitle: 'Engineering a distributed cloud platform that scaled a Nordic fintech from regional startup to global infrastructure capable of serving millions of concurrent users.',
  heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600',
  client: 'FinVault Technologies',
  industry: 'Financial Technology',
  timeline: '11 months',
  teamSize: '10 engineers',
  overview:
    'FinVault Technologies had built a compelling B2B financial operations platform that was gaining significant market traction across the Nordic region. With a Series B funding round closed and expansion into Western Europe and North America underway, their engineering team faced a hard reality: the platform architecture that had served them well at 50,000 users was fundamentally incapable of supporting the projected 10x growth in their 18-month roadmap. Database contention during peak hours was already causing latency degradation. Their monolithic backend was deployed to a single AWS region. The on-call burden was unsustainable. Danlogics was engaged to design and deliver a globally distributed SaaS platform architecture that would give FinVault the engineering foundation to scale confidently to millions of users.',
  challenge:
    'FinVault\'s existing platform was architecturally sound for an early-stage product but carried the structural limitations of a system built for speed-to-market rather than scale. The monolithic architecture, single-region deployment, and shared database model created interconnected failure modes that would worsen exponentially with user growth.',
  challengePoints: [
    'Monolithic backend with shared database creating bottlenecks at 50,000 concurrent users',
    'Single-region AWS deployment with no disaster recovery capability or geographic failover',
    'Database read performance degrading 300% during market-hour peak load windows',
    'Zero horizontal scaling capability — vertical scaling was approaching practical limits',
    'No multi-tenancy isolation — one client\'s heavy usage impacted all other clients',
    'On-call engineers responding to 3-5 incidents weekly, causing team burnout and attrition risk',
    'Compliance requirements for EU GDPR and US financial data residency conflicting with single-region model',
  ],
  solution:
    'We designed and engineered a globally distributed SaaS foundation — a multi-region, multi-tenant platform architecture built on domain-driven microservices, a globally replicated data tier, and a sophisticated tenant isolation model that guarantees performance predictability and regulatory compliance simultaneously.',
  solutionPoints: [
    'Domain-driven microservices decomposition of the monolithic backend into 14 autonomous services',
    'Multi-region active-active deployment across EU-West, US-East, and AP-Southeast',
    'Globally distributed data tier with automatic geo-routing for data residency compliance',
    'Read replica strategy eliminating peak-load database contention entirely',
    'Strict multi-tenancy isolation with per-tenant resource quotas and performance SLAs',
    'Event-driven architecture enabling asynchronous processing of high-volume financial operations',
    'Automated infrastructure-as-code with zero-touch deployment across all regions',
    'Comprehensive observability platform with automated incident detection and resolution',
  ],
  phases: [
    {
      number: '01',
      title: 'Architecture Assessment',
      description:
        'We began with a rigorous two-week architecture assessment — analyzing query patterns across 18 months of production metrics, mapping service dependencies in the monolith, identifying tenant isolation boundaries, and stress-testing the existing system to characterize exact failure thresholds. This gave us a precise understanding of where architectural debt was concentrated and enabled us to sequence the decomposition work to maximize early impact.',
    },
    {
      number: '02',
      title: 'Domain Decomposition',
      description:
        'Working alongside the FinVault engineering team, we defined 14 service domains — each mapping to a clear business capability: authentication and identity, tenant management, financial transactions, reporting and analytics, notifications, billing, audit logging, integrations, and more. Each domain was designed with a strict API contract, independent data ownership, and the ability to scale independently. We used the strangler fig pattern to extract services from the monolith iteratively without disrupting live operations.',
    },
    {
      number: '03',
      title: 'Data Tier Architecture',
      description:
        'The data architecture was the most critical and complex element of the platform rebuild. We designed a globally distributed data tier using CockroachDB for transactional data (providing strong consistency with geographic distribution), combined with a read-replica strategy that routes analytical queries to regional read replicas. Data residency routing was implemented at the application tier — each tenant\'s data is anchored to a primary region based on their regulatory requirements, with automatic failover to a secondary region maintaining full compliance.',
    },
    {
      number: '04',
      title: 'Multi-Region Deployment',
      description:
        'We built a fully automated multi-region deployment pipeline using Terraform, Kubernetes, and ArgoCD. All infrastructure across three AWS regions is defined as code, enabling complete environment recreation in under 45 minutes from scratch. Blue-green deployment patterns are used for all production releases. Traffic routing across regions is managed by a global load balancer layer with health checks, latency-based routing, and automatic failover. The first multi-region deployment was executed live with zero client-visible downtime.',
    },
    {
      number: '05',
      title: 'Observability & Operations',
      description:
        'We built a comprehensive observability platform giving the FinVault engineering team complete visibility across all regions, services, and tenants. Automated anomaly detection identifies performance degradation before it becomes user-visible. Runbook automation resolves the top 15 recurring incident types without human intervention. A custom tenant health dashboard gives the operations team per-tenant SLA compliance visibility in real time. Since the platform launch, on-call incident volume has dropped from 4.2 incidents per week to 0.3.',
    },
  ],
  metrics: [
    { value: '250%', label: 'User Capacity Increase' },
    { value: '99.99%', label: 'Platform Uptime SLA' },
    { value: '3', label: 'Global Regions Active' },
    { value: '0.3', label: 'Incidents per Week' },
  ],
  technologies: [
    'TypeScript', 'Node.js', 'React', 'Kubernetes', 'Terraform', 'ArgoCD',
    'CockroachDB', 'Redis', 'Apache Kafka', 'AWS', 'Datadog', 'OpenTelemetry',
    'Go', 'gRPC', 'PostgreSQL', 'Nginx', 'HashiCorp Vault', 'GitHub Actions',
  ],
  outcome:
    'Eleven months after engagement start, FinVault Technologies launched on the new global platform infrastructure to a seamless experience for their 50,000 existing users — with zero service interruption during migration. Within six months of launch, the platform absorbed growth to 380,000 active users with no latency degradation and no unplanned incidents. The multi-region architecture satisfies EU GDPR and US financial data residency requirements simultaneously without operational complexity. Engineering team on-call burden dropped by 93%, and the senior engineering team was freed from infrastructure firefighting to focus on product innovation. FinVault\'s Series C investors cited the platform architecture as a material factor in their investment decision.',
  testimonial: {
    quote:
      'We knew we needed to rebuild the foundation, but we were terrified of the disruption. Danlogics managed the entire migration without a single minute of client-visible downtime. The new platform has transformed what our engineering team can do — we went from spending 60% of our time on infrastructure to 10%. That capacity goes directly into product.',
    author: 'Chief Technology Officer',
    role: 'FinVault Technologies',
  },
  nextCase: {
    title: 'Neural ERP Architecture',
    href: '/case-studies/neural-erp-architecture',
  },
};

export default function GlobalSaaSPage() {
  return <CaseStudyLayout data={data} />;
}
