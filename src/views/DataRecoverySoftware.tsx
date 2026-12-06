import React from 'react';
import { CaseStudyLayout } from '@/components/layout/CaseStudyLayout';

const data = {
  category: 'Systems Engineering',
  title: 'Cross-Platform Data Recovery Software',
  subtitle: 'Engineering a sector-level recovery engine in C/C++ capable of recovering lost data from corrupted NTFS, FAT, APFS, HFS+, and RAW partitions across Windows and macOS.',
  heroImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1600',
  client: 'Enterprise Software Client',
  industry: 'Data Management & Recovery',
  timeline: '10 months',
  teamSize: '6 engineers',
  overview:
    'Organizations across industries routinely face catastrophic data loss from partition corruption, malware attacks, accidental formatting, and hardware failures. Existing recovery tools on the market lacked deep RAW file carving capabilities, modern APFS/HFS+ support, and the multi-threaded performance required for enterprise-scale storage volumes. Danlogics was engaged to design and build a professional-grade, cross-platform data recovery application from the ground up — targeting both Windows and macOS environments with full support for all major filesystem types.',
  challenge:
    'The fundamental challenge was engineering at the lowest level of the storage stack — reading raw sectors, parsing filesystem metadata structures, and reconstructing file hierarchies from damaged or partially overwritten partition tables — all without corrupting any recoverable data in the process.',
  challengePoints: [
    'NTFS Master File Table (MFT) corruption making standard directory traversal impossible',
    'FAT12/FAT16/FAT32 cluster chain fragmentation with no intact File Allocation Table',
    'APFS and HFS+ volume structures entirely absent from existing open-source recovery tools',
    'RAW file carving required across volumes with no intact filesystem metadata whatsoever',
    'Multi-terabyte NVMe and HDD volumes requiring multi-threaded scanning without blocking the UI',
    'Cross-platform requirement spanning Windows 10/11 and macOS 12+ with a unified codebase',
    'File preview capability needed before final recovery to validate file integrity',
  ],
  solution:
    'We engineered a native C/C++ recovery engine operating directly at the sector level, with a Qt/QML-based cross-platform interface. The engine implements independent parsers for every major filesystem and a signature-based RAW carving subsystem — giving it recovery capability even when all filesystem metadata has been destroyed.',
  solutionPoints: [
    'C/C++ sector-level I/O engine with direct block device access on both Windows (WinAPI) and macOS (IOKit)',
    'NTFS recovery module: MFT reconstruction from journal logs, orphan record linkage, and attribute parsing for resident/non-resident data',
    'FAT recovery module: cluster chain rebuilding via directory entry signatures and cross-referencing intact sectors',
    'APFS/HFS+ parser: B-tree node traversal for APFS volume superblocks and HFS+ catalog file reconstruction',
    'RAW carving engine: 200+ file type signature database (JPEG, PDF, DOCX, MP4, ZIP, and more) with offset-aligned sector scanning',
    'Multi-threaded scan architecture using a thread pool to parallelize sector processing across CPU cores',
    'Qt/QML interface providing real-time scan progress, directory tree preview, and file-level recovery selection',
    'Disk image (.dd, .img) support for forensic workflows and safe recovery without touching source media',
  ],
  phases: [
    {
      number: '01',
      title: 'Filesystem Research & Architecture',
      description:
        'We began with six weeks of deep filesystem specification study — NTFS internals (MFT, attribute types, journal), FAT cluster chain mechanics, APFS B-tree structures, and HFS+ catalog format. We produced a recovery engine architecture with cleanly separated filesystem modules sharing a common sector-reader interface, allowing future filesystem support to be added as independent modules without modifying the core.',
    },
    {
      number: '02',
      title: 'Core Engine Development',
      description:
        'The C/C++ sector I/O layer was built first — abstracting raw block device access on both Windows (using CreateFile with GENERIC_READ on physical drives) and macOS (using IOKit and BSD raw disk access). This layer became the foundation for all filesystem parsers. Each parser was developed and tested independently against known-good corrupted disk images before integration.',
    },
    {
      number: '03',
      title: 'NTFS & FAT Recovery Modules',
      description:
        'NTFS recovery was the most complex module — requiring MFT record reconstruction from the $MFTMirr backup, cross-referencing the $LogFile journal for recent changes, and rebuilding parent-child directory relationships from orphaned MFT entries. FAT recovery used a combination of directory entry signature scanning and reverse-engineering cluster chains from sector content patterns.',
    },
    {
      number: '04',
      title: 'APFS/HFS+ & RAW Carver',
      description:
        'The APFS parser traversed the B-tree node structure to locate the volume superblock, container superblock, and object map — reconstructing the directory hierarchy even from partially overwritten volumes. The RAW carving engine was built with a 200+ signature database and runs as a final fallback pass over all unallocated sectors, grouping recovered fragments by file type for user review.',
    },
    {
      number: '05',
      title: 'UI Integration & Cross-Platform QA',
      description:
        'The Qt/QML interface was built to remain fully responsive during multi-hour deep scans using an asynchronous signal/slot architecture. Real-time scan progress, a live-updating directory tree, file type filtering, and byte-level hex preview were all implemented. Cross-platform QA was conducted against 40+ real-world corrupted disk scenarios on both Windows and macOS before release.',
    },
  ],
  metrics: [
    { value: '200+', label: 'File Signatures Supported' },
    { value: '4', label: 'Filesystems Supported (NTFS, FAT, APFS, HFS+)' },
    { value: '2', label: 'Platforms (Windows & macOS)' },
    { value: '~95%', label: 'Recovery Rate on Test Corpus' },
  ],
  technologies: [
    'C', 'C++', 'Qt 6', 'QML', 'WinAPI', 'IOKit',
    'NTFS', 'FAT32', 'APFS', 'HFS+', 'CMake',
    'Multithreading (std::thread)', 'Disk Imaging (dd)', 'Python (test tooling)',
  ],
  outcome:
    'The delivered application provides enterprise-grade data recovery across all major filesystem types on both Windows and macOS. The multi-threaded scan engine processes large NVMe volumes significantly faster than comparable single-threaded tools. The RAW carving subsystem successfully recovers files from volumes with completely destroyed metadata — a capability absent from most commercial tools at this price point. The client deployed the software commercially and received strong adoption in digital forensics and IT recovery workflows.',
  testimonial: {
    quote:
      'The depth of filesystem knowledge Danlogics brought to this project was exceptional. They built recovery capabilities from scratch that competing products have spent years developing. The APFS support alone set us apart in the market immediately.',
    author: 'Product Director',
    role: 'Enterprise Software Client',
  },
  nextCase: {
    title: 'Intelligent Multi-WAN Traffic Routing',
    href: '/case-studies/multi-wan-routing',
  },
};

export default function DataRecoverySoftwarePage() {
  return <CaseStudyLayout data={data} />;
}
