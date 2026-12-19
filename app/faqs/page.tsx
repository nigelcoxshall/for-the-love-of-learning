import { Intro, NextSteps } from '@/components/site';

export const metadata = { title: 'Frequently asked questions' };
const questions = [
  ['How do I know whether my child needs an assessment?', 'If the same difficulties keep cropping up despite practice and support, it’s worth talking them through. You don’t have to know whether it’s dyslexia or dyscalculia before you call me.'],
  ['What should I do before the assessment?', 'I’ll ask you and your child’s school to complete a questionnaire each. It helps to include examples of things your child finds easy as well as things they find difficult.'],
  ['Where will we meet?', 'I usually see children at my home in St Mary, Jersey. An online dyslexia assessment may be possible, depending on your child’s needs.'],
  ['How long will it take?', 'I usually allow two to three hours for dyslexia and a further two hours if I’m also assessing for dyscalculia. We can meet over one or two sessions. If you’re enquiring about dyscalculia alone, please ask me about timings.'],
  ['How much does an assessment cost?', 'The assessment fee is £800. Please ask me to confirm the total if you’re considering both assessments.'],
  ['When will the report be ready?', 'I usually complete the report within a week of the assessment. It explains my findings and includes suggestions for supporting your child.'],
  ['Can I share the report with school?', 'Yes. You can share the report with your child’s teacher and use the recommendations to discuss what might help in class.'],
];

export default function Questions() {
  return <>
    <Intro title="Frequently asked questions"><p>If there’s something else you’d like to ask, you’re very welcome to phone or email me.</p></Intro>
    <article className="wrap">
      {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      <NextSteps />
    </article>
  </>;
}
