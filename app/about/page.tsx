import { Intro, NextSteps } from '@/components/site';

export const metadata = { title: 'About Suzanne Coxshall' };
export default function About() {
  return <>
    <Intro title="About me"><p>I’m Suzanne Coxshall. I’ve been a teacher for over 20 years and specialise in helping children with literacy and numeracy difficulties.</p></Intro>
    <article className="wrap">
      <h2>From Jersey to the classroom</h2>
      <p>I was born and brought up in Jersey. After my A levels, I went to university in Edinburgh, where I gained a master’s degree in interpreting and translating French and Spanish.</p>
      <p>I then completed my PGCE in Canterbury and began my teaching career abroad, working in Spain, France and Switzerland. I returned home to Jersey in my late twenties and married my husband. We have three lovely girls.</p>
      <h2>My work today</h2>
      <p>I currently teach part time in Jersey. I’m a qualified dyslexia (BDA) and dyscalculia (DA) tutor and I’m qualified to assess for both dyslexia and dyscalculia.</p>
      <p>I’m a member of Patoss and a SASC-approved assessor. I hold a current enhanced DBS certificate and have full professional indemnity insurance.</p>
      <NextSteps />
    </article>
  </>;
}
