import React from 'react';
import { CaseStudyLayout } from '@/components/layout/CaseStudyLayout';

const data = {
  category: 'Linux Kernel Engineering',
  title: 'Intelligent Multi-WAN Traffic Routing',
  subtitle: 'Building a Linux kernel-level routing system with real-time metrics, automatic WAN failover, and QoS-based traffic prioritisation for enterprise network infrastructure.',
  heroImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1600',
  client: 'Enterprise Network Infrastructure Client',
  industry: 'Network Infrastructure & Telecommunications',
  timeline: '8 months',
  teamSize: '4 engineers',
  overview:
    'Enterprise networks relying on a single WAN link face an unavoidable trade-off: either over-provision bandwidth at high cost, or accept congestion and downtime. Organizations with multiple WAN connections — broadband, fibre, LTE, MPLS — lacked the tooling to intelligently distribute traffic across them in real time. VoIP calls dropped during peak hours, video conferencing degraded under load, and any single WAN failure caused complete outages. Danlogics was engaged to design and build a Linux kernel-level multi-WAN routing system that could dynamically distribute traffic based on real-time link health metrics and apply Quality of Service rules to ensure critical traffic was always prioritised.',
  challenge:
    'The core engineering challenge was operating inside the Linux kernel networking stack — intercepting packets before routing decisions were finalized, measuring link health without disrupting live traffic, and making sub-millisecond forwarding decisions based on continuously updated metrics.',
  challengePoints: [
    'No existing open-source solution combining real-time metric-based routing with automatic failover and QoS in a single kernel module',
    'VoIP traffic (SIP/RTP) was indistinguishable from general traffic without deep packet inspection at the kernel level',
    'Per-flow session affinity required — TCP connections could not be rerouted mid-session without causing resets',
    'Link latency and packet loss measurement had to be passive (non-intrusive) to avoid inflating bandwidth usage',
    'Automatic failover had to occur within 200ms to prevent VoIP call drops on WAN link failures',
    'Configuration interface needed to be accessible to network administrators without kernel expertise',
  ],
  solution:
    'We engineered a Linux kernel module using Netfilter hooks to intercept and classify packets at the PREROUTING and POSTROUTING stages. A userspace daemon continuously measures WAN link health via passive analysis and lightweight active probes, feeding metrics into the kernel module\'s routing decision engine via a shared memory interface for zero-copy, low-latency updates.',
  solutionPoints: [
    'Linux kernel module using Netfilter NF_INET_PRE_ROUTING and NF_INET_POST_ROUTING hooks for packet interception',
    'Real-time WAN health metrics: RTT (round-trip time), jitter, packet loss percentage, and available bandwidth — updated every 500ms',
    'Flow-aware routing table maintaining per-5-tuple (src IP, dst IP, src port, dst port, protocol) WAN assignment for session affinity',
    'Automatic failover: WAN link marked degraded at >5% packet loss or >150ms jitter; traffic redistributed to healthy links within 200ms',
    'Traffic classifier with DPI signatures for SIP, RTP, HTTP/S, DNS, and generic TCP/UDP — enabling per-class QoS policies',
    'Weighted round-robin and least-latency routing algorithms selectable per traffic class',
    'Userspace configuration daemon with CLI and optional web UI for WAN link registration, weight assignment, and QoS rule definition',
    'Shared memory ring buffer between kernel module and userspace daemon for lock-free metric updates at kernel speed',
  ],
  phases: [
    {
      number: '01',
      title: 'Kernel Architecture Design',
      description:
        'We spent four weeks designing the kernel module architecture — specifically the interaction between the Netfilter hook chain and the routing decision engine. The key design decision was separating metric collection into userspace (for maintainability) while keeping routing decisions entirely in kernel space (for performance). The shared memory interface design was critical: a lock-free ring buffer allowing the userspace daemon to push metric updates without blocking the kernel hot path.',
    },
    {
      number: '02',
      title: 'Netfilter Hook Implementation',
      description:
        'The kernel module was implemented in C against the Linux 5.x/6.x kernel API. The PREROUTING hook intercepts all incoming packets and applies destination-based routing overrides. The POSTROUTING hook handles source NAT (MASQUERADE) for the selected WAN interface. The flow table was implemented as a hash map with RCU (Read-Copy-Update) locking to allow lock-free reads from the hot path while writes are protected.',
    },
    {
      number: '03',
      title: 'Metric Collection & Failover Engine',
      description:
        'The userspace daemon was written in C using raw sockets for passive traffic monitoring and ICMP echo sequences for active latency probing. Jitter was calculated as the variance of inter-packet delay on ICMP probe responses. The failover engine maintained a state machine per WAN link — healthy, degraded, failed — with hysteresis to prevent flapping. When a link entered the failed state, the kernel module received a metric update and immediately stopped routing new flows to that interface.',
    },
    {
      number: '04',
      title: 'QoS & Traffic Classification',
      description:
        'The traffic classifier used a signature database to identify VoIP (SIP port 5060, RTP port range 10000–20000), HTTP/S, DNS, and generic traffic from the packet headers in the Netfilter hook. Each class was assigned a routing policy: VoIP always routed to the lowest-jitter WAN; HTTP/S distributed by weighted round-robin; bulk transfers sent to the highest-bandwidth available link. Linux tc (Traffic Control) with HTB qdisc was integrated for egress bandwidth shaping per WAN interface.',
    },
    {
      number: '05',
      title: 'Configuration Interface & QA',
      description:
        'The CLI configuration interface was built using a Unix domain socket between the daemon and a separate control utility, with a structured binary protocol for low-overhead commands. A lightweight web dashboard was added for network administrators preferring a graphical view of WAN status, current traffic distribution, and QoS rule management. System QA was conducted in a lab environment simulating WAN failures, packet loss injection, and high-concurrency VoIP call scenarios.',
    },
  ],
  metrics: [
    { value: '<200ms', label: 'WAN Failover Time' },
    { value: '4+', label: 'Simultaneous WAN Links Supported' },
    { value: '500ms', label: 'Metric Refresh Interval' },
    { value: '0', label: 'VoIP Drop Rate on Single-Link Failure' },
  ],
  technologies: [
    'C (Kernel)', 'Linux Kernel Module', 'Netfilter', 'Netlink',
    'RCU Locking', 'Raw Sockets', 'ICMP Probing',
    'tc / HTB / Traffic Control', 'iptables', 'iproute2',
    'Linux 5.x / 6.x API', 'C (Userspace Daemon)', 'Unix Domain Sockets',
    'HTML/CSS/JS (Web Dashboard)',
  ],
  outcome:
    'The deployed system eliminated single-WAN-failure outages entirely — automatic failover redistributes traffic to surviving links before VoIP sessions drop. VoIP call quality improved measurably due to consistent routing to the lowest-jitter link regardless of overall network load. Organizations using the system were able to replace expensive single MPLS circuits with multiple lower-cost WAN links — achieving higher total bandwidth at reduced monthly cost while improving resilience. The kernel module operates stably under production load across Linux 5.x and 6.x kernels.',
  testimonial: {
    quote:
      'Before this system, a single ISP issue meant an office-wide outage. Now our WAN links work as a coordinated, intelligent pool — we have not had a VoIP disruption since deployment. The engineering depth Danlogics brought to a kernel-level problem was exactly what we needed.',
    author: 'Head of Network Infrastructure',
    role: 'Enterprise Network Client',
  },
  nextCase: {
    title: 'Neural ERP Architecture',
    href: '/case-studies/neural-erp-architecture',
  },
};

export default function MultiWanRoutingPage() {
  return <CaseStudyLayout data={data} />;
}
