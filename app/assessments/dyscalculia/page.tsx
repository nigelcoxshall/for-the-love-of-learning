import { Guide, Signs } from '@/components/site';

export const metadata = { title: 'Dyscalculia assessments in Jersey' };
const definition = 'a specific and persistent difficulty in understanding numbers which can lead to a diverse range of difficulties with mathematics. It will be unexpected in relation to age, level of education and experience and occurs across all ages and abilities. Mathematics difficulties are best thought of as a continuum, not a distinct category, and they have many causal factors. Dyscalculia falls at one end of the spectrum and will be distinguishable from other maths issues due to the severity of difficulties with number sense, including subitising, symbolic and non-symbolic magnitude comparison, and ordering. It can occur singly but can also co-occur with other specific learning difficulties, mathematics anxiety, and medical conditions.';

export default function Dyscalculia() {
  return <Guide name="dyscalculia" definition={definition} intro="Dyscalculia is a persistent difficulty with understanding numbers. Your child might need to count the dots on a dice each time, rather than recognising at a glance how many there are.">
    <Signs title="Understanding numbers">
      <li>Struggle with place value, for example knowing what the 5 means in 52.</li>
      <li>Find fractions, decimals, ratios and percentages difficult.</li>
      <li>Have particular difficulty rounding numbers or estimating.</li>
      <li>Struggle to remember and recall basic number facts.</li>
    </Signs>
    <Signs title="Working things out">
      <li>Use their fingers for simple sums or struggle with mental calculations.</li>
      <li>Lose their place partway through a calculation.</li>
      <li>Quickly forget a method they’d previously mastered.</li>
      <li>Complete a sum by following steps without being able to explain them.</li>
    </Signs>
    <Signs title="Time and money">
      <li>Find it hard to tell the time on an analogue clock.</li>
      <li>Struggle to judge how long something will take or how much time has passed.</li>
      <li>Find it difficult to understand money or work out change.</li>
    </Signs>
    <Signs title="In the classroom">
      <li>Feel anxious about maths or lack confidence.</li>
      <li>Need more time to answer questions.</li>
      <li>Find word problems difficult to read and understand.</li>
      <li>Struggle to link words such as “subtract” to symbols such as −.</li>
      <li>Hold back from asking questions when they don’t understand.</li>
    </Signs>
  </Guide>;
}
