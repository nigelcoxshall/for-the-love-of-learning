import Link from 'next/link';
import { Intro } from '@/components/site';

export const metadata = { title: 'What an assessment involves' };
export default function Assessments() {
  return <>
    <Intro title="What an assessment involves"><p>I usually carry out assessments face to face at my home in St Mary, Jersey. Depending on your child’s needs, I can also assess for dyslexia online.</p></Intro>
    <article className="wrap">
      <h2>Before we meet</h2>
      <p>I ask for two questionnaires to be completed before the assessment. One is for you to fill in and the other is for your child’s school or, where appropriate, your workplace.</p>
      <p>These help me get to know you or your child. I’m just as interested in what comes easily as I am in what takes a little more effort.</p>
      <h2>On the day</h2>
      <p>I carry out the assessment over one or two sessions. A <Link href="/assessments/dyslexia">dyslexia assessment</Link> usually takes two to three hours. If I’m also assessing for <Link href="/assessments/dyscalculia">dyscalculia</Link>, allow a further two hours.</p>
      <p>If your child is worried about coming, please let me know. We can talk about what to expect before you arrive.</p>
      <h2>After the assessment</h2>
      <p>It usually takes me up to a week to complete the report. I’ll explain what I’ve found and suggest practical ways to help your child at home and at school.</p>
      <h2>How much does it cost?</h2>
      <p>The assessment fee is £800. If you’re considering both assessments, please ask me about the total cost and timings before making arrangements.</p>
      <div className="actions"><Link className="button" href="/contact">Contact me</Link><Link href="/faqs">Frequently asked questions →</Link></div>
    </article>
  </>;
}
