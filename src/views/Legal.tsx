import React from 'react';
import LegalPage from './LegalPage';

export default function Legal() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Legal Notice"
      intro="Company information and the terms for using this website."
      updated="8 December 2026"
      sections={[
        { heading: 'Company', body: <>
          <p><strong>Danlogics</strong><br />CVR: 41990139<br />Brønshøj, Copenhagen, Denmark<br />Email: <a href="mailto:info@danlogics.com">info@danlogics.com</a><br />Phone: +45 81 18 16 64</p>
          <p>Development centre: 14, First Floor, Syed Ashiq Hussain Road, Shama Chowk, Lahore, Pakistan.</p>
        </> },
        { heading: 'Using this website', body: <p>The content of this website is for general information about Danlogics and our services. It is not a binding offer; the scope, price and terms of any engagement are set out in a written agreement.</p> },
        { heading: 'Intellectual property', body: <p>Text, graphics, the Danlogics name and logo on this site belong to Danlogics or are used under licence. You may share links to our pages, but please ask before reusing our content or branding.</p> },
        { heading: 'Case studies', body: <p>Case studies describe projects delivered by Danlogics. To protect client confidentiality, client names and identifying details may be withheld or changed. Results describe the outcome of that specific project and are not a guarantee of future results.</p> },
        { heading: 'Links to other sites', body: <p>We link to other websites, such as our social media profiles. We are not responsible for their content or privacy practices.</p> },
        { heading: 'Governing law', body: <p>These terms are governed by Danish law, and any dispute is subject to the jurisdiction of the Danish courts.</p> },
      ]}
    />
  );
}
