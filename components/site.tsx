import Image from 'next/image';
import Link from 'next/link';

export function Header() {
  return <header>
    <Link href="/"><Image src="/flol.png" alt="For the Love of Learning – home" width={1750} height={680} preload /></Link>
    <nav aria-label="Main">
      <Link href="/about">About me</Link>
      <Link href="/assessments/dyslexia">Dyslexia</Link>
      <Link href="/assessments/dyscalculia">Dyscalculia</Link>
      <Link href="/assessments">How it works</Link>
      <Link href="/faqs">FAQs</Link>
      <Link className="button" href="/contact">Contact me</Link>
    </nav>
  </header>;
}

export function ContactDetails() {
  return <address>
    <a href="tel:+447797817574">07797 817574</a>
    <a href="mailto:suzanne.coxshall@gmail.com">suzanne.coxshall@gmail.com</a>
  </address>;
}

export function Footer() {
  return <footer>
    <Link href="/">For the Love of Learning</Link>
    <p>Suzanne Coxshall · St Mary, Jersey</p>
    <ContactDetails />
    <Link href="/contact#privacy">Privacy &amp; website terms</Link>
  </footer>;
}

type Content = { title: string; children: React.ReactNode };
export function Intro({ title, children }: Content) {
  return <div className="intro"><div className="wrap">
    <h1>{title}</h1>{children}
  </div></div>;
}

export function NextSteps() {
  return <div className="actions">
    <Link className="button" href="/contact">Ask me about an assessment</Link>
    <Link href="/assessments">What an assessment involves →</Link>
  </div>;
}

export function Signs({ title, children }: Content) {
  return <section><h3>{title}</h3><ul>{children}</ul></section>;
}

export function Guide({ name, intro, definition, children }: {
  name: string; intro: string; definition: string; children: React.ReactNode;
}) {
  return <>
    <Intro title={`What is ${name}?`}><p>{intro}</p></Intro>
    <article className="wrap">
      <p>{name === 'dyslexia' ? 'Dyslexia' : 'Dyscalculia'} is a specific learning difficulty that can run in families. It can affect people of all abilities and is not a measure of intelligence.</p>
      <details><summary>Read the full {name === 'dyslexia' ? 'Delphi definition adopted by SASC' : 'SASC definition'}</summary>
        <blockquote>“{definition}”</blockquote><p>SASC, 2025</p>
      </details>
      <h2>What might I notice?</h2>
      <p>People with {name} may experience some of the following difficulties.</p>
      <div className="cards">{children}</div>
      <h2>Would an assessment help?</h2>
      <p>These signs alone don’t tell us whether your child has {name}. If you recognise some of them, tell me what you’ve noticed at home and what your child’s teacher has seen in class. We can talk about whether an assessment would help.</p>
      <NextSteps />
    </article>
  </>;
}
