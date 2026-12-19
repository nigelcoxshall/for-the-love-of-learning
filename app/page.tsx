import Link from 'next/link';
import { Intro, NextSteps } from '@/components/site';

export default function Home() {
  return <>
    <Intro title="Dyslexia and dyscalculia assessments in Jersey">
      <p>I’m Suzanne Coxshall. I’ve been teaching for over 20 years and specialise in helping children who find reading, spelling or maths difficult.</p>
      <NextSteps />
    </Intro>
    <article className="wrap">
      <h2>What have you noticed at home?</h2>
      <p>Perhaps your child can tell you a wonderful story but struggles to write it down. Or you’ve spent the evening practising times tables together and by the morning it’s as though you’d never looked at them.</p>
      <p>It can be hard to know when to ask for help. Here are some of the things I look for.</p>
      <div className="cards">
        <section><h3>Reading and spelling</h3>
          <p>Does your child lose their place when reading, guess at words or spell the same word several different ways?</p>
          <Link href="/assessments/dyslexia">What is dyslexia? →</Link>
        </section>
        <section><h3>Numbers and maths</h3>
          <p>Does your child find it difficult to work out which number is bigger, tell the time or count out money?</p>
          <Link href="/assessments/dyscalculia">What is dyscalculia? →</Link>
        </section>
      </div>
      <h2>How can I help?</h2>
      <p>I teach part time in Jersey and carry out assessments at my home in St Mary. I want to understand what your child enjoys and does well, as well as what they find difficult. That helps me suggest ways to support them at home and at school.</p>
      <Link href="/about">A little more about me →</Link>
    </article>
  </>;
}
