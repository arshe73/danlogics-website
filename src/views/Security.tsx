import React from 'react';
import LegalPage from './LegalPage';

export default function Security() {
  return (
    <LegalPage
      eyebrow="Security"
      title="Security & Disclosure"
      intro="How we protect this website, and how to tell us if you find a vulnerability."
      updated="8 December 2026"
      sections={[
        { heading: 'How this site is protected', body: <ul>
          <li>Served only over HTTPS, with strict security headers.</li>
          <li>A static site: no database and no user accounts on this website.</li>
          <li>Forms are checked for origin, rate-limited and filtered for spam before anything is sent.</li>
        </ul> },
        { heading: 'Reporting a vulnerability', body: <>
          <p>If you believe you have found a security issue in this website or in a Danlogics system, email <a href="mailto:info@danlogics.com?subject=Security%20report">info@danlogics.com</a> with the subject “Security report”. Please include:</p>
          <ul>
            <li>what you found and where (URL or system),</li>
            <li>steps to reproduce it,</li>
            <li>how you think it could be exploited.</li>
          </ul>
        </> },
        { heading: 'What we ask', body: <p>Act in good faith: don't access or change data that isn't yours, don't disrupt our services, and give us reasonable time to fix the issue before telling anyone else. Please don't use social engineering, phishing or physical attacks.</p> },
        { heading: 'What we promise', body: <p>We will confirm we received your report, keep you updated while we fix it, and credit you if you wish. We will not take legal action against anyone who reports an issue in good faith under these guidelines.</p> },
      ]}
    />
  );
}
