import React from 'react';
import LegalPage from './LegalPage';

export default function Privacy() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy Policy"
      intro="How Danlogics handles the personal data you share with us through this website, in line with the EU General Data Protection Regulation (GDPR)."
      updated="8 December 2026"
      sections={[
        { heading: 'Who is responsible', body: <p>Danlogics (CVR 41990139), Brønshøj, Copenhagen, Denmark, is the data controller for this website. Contact us about anything in this policy at <a href="mailto:info@danlogics.com">info@danlogics.com</a> or +45 81 18 16 64.</p> },
        { heading: 'What we collect', body: <>
          <p>We only collect what you choose to send us:</p>
          <ul>
            <li><strong>Project brief and contact forms:</strong> your name, work email, company, budget and the project description you write.</li>
            <li><strong>Session booking:</strong> your name, email, company and the time and topic you choose.</li>
          </ul>
          <p>When you submit a form, its contents are emailed to our team. We don't store form submissions in a database on this website.</p>
        </> },
        { heading: 'Why we use it', body: <p>We use your details to reply to your enquiry, prepare a proposal or hold the session you booked (GDPR Art. 6(1)(b), steps taken at your request before a contract). We do not use them for newsletters or advertising, and we never sell them.</p> },
        { heading: 'Technical data', body: <>
          <p>Like any website, our hosting provider processes your IP address in server logs to deliver pages and keep the site secure. Our form handler also uses your IP address briefly to block spam (limiting how many messages can be sent in a short time). Legal basis: our legitimate interest in running a secure website (Art. 6(1)(f)).</p>
          <p><strong>No tracking cookies.</strong> This site sets no cookies and runs no analytics. Your light/dark theme choice, and the fact that you closed our cookie notice, are saved only in your own browser (local storage) and never sent to us.</p>
        </> },
        { heading: 'Who else receives data', body: <ul>
          <li><strong>Hostinger</strong>: hosts this website and sends form messages to our inbox.</li>
          <li><strong>Cloudinary, Unsplash and Google Firebase</strong>: deliver some of the videos and images on the site, so your browser connects to them and they see your IP address.</li>
        </ul> },
        { heading: 'How long we keep it', body: <p>We keep enquiry emails for as long as we need them to handle your request. If it does not lead to a project, we delete them within 24 months. Client correspondence is kept as long as Danish bookkeeping law requires.</p> },
        { heading: 'Your rights', body: <p>You can ask to see, correct, delete or export your data, or object to or restrict how we use it. Email <a href="mailto:info@danlogics.com">info@danlogics.com</a> and we will reply within one month. You can also complain to the Danish Data Protection Agency (Datatilsynet) at <a href="https://www.datatilsynet.dk" rel="noopener noreferrer" target="_blank">datatilsynet.dk</a>.</p> },
      ]}
    />
  );
}
