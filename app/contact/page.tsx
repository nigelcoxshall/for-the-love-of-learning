import { ContactDetails, Intro } from '@/components/site';
import Link from 'next/link';

export const metadata = { title: 'Contact Suzanne in Jersey' };
export default function Contact() {
  return <>
    <Intro title="Contact me">
      <p>If you’re wondering whether an assessment would help, please give me a call or send me an email.</p>
      <div className="actions"><ContactDetails /></div>
    </Intro>
    <article className="wrap">
      <h2>What should I include?</h2>
      <p>Your name, how best to reach you and a brief outline of what you’ve noticed are enough. Please don’t send school reports or sensitive information with your first email.</p>
      <h2>What happens next?</h2>
      <p>We’ll talk about your concerns and whether an assessment would be helpful. If you’d like to go ahead, we’ll agree a time and I’ll explain what to do before we meet.</p>
      <Link href="/assessments">What an assessment involves →</Link>
      <details id="privacy"><summary>Privacy and website terms</summary>
        <p>This website provides general information. Reading about the signs of dyslexia or dyscalculia isn’t a diagnosis, and making an enquiry doesn’t book an appointment.</p>
        <p>The phone and email links open your own apps. I use the details you give me to respond to your enquiry. Please contact me if you have questions about your information or need another way to read this site.</p>
        <p>This site uses Vercel for hosting. The host may process technical information such as your IP address when serving pages. I haven’t added advertising cookies or visitor analytics.</p>
      </details>
    </article>
  </>;
}
