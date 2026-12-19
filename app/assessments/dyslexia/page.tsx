import { Guide, Signs } from '@/components/site';

export const metadata = { title: 'Dyslexia assessments in Jersey' };
const definition = 'as a set of processing difficulties that affect the acquisition of reading and spelling. In dyslexia, some or all aspects of literacy attainment are weak in relation to age, standard teaching and instruction, and level of other attainments. Across all languages, difficulties in reading fluency and spelling are key markers of dyslexia. Dyslexic difficulties exist on a continuum and can be experienced to various degrees of severity. The nature and developmental trajectory of dyslexia depend on multiple genetic and environmental influences. Dyslexia can affect the acquisition of other skills, such as mathematics, reading comprehension or learning another language. The most commonly observed cognitive impairment in dyslexia is a difficulty in phonological processing (i.e., in phonological awareness, phonological processing speed or phonological memory). However, phonological difficulties do not fully explain the variability that is observed. Working memory, processing speed and orthographic skills can contribute to the impact of dyslexia. Dyslexia frequently co-occurs with one or more other developmental difficulties, including developmental language disorder, dyscalculia, ADHD, and developmental coordination disorder.';

export default function Dyslexia() {
  return <Guide name="dyslexia" definition={definition} intro="Dyslexia affects how we learn to read and spell. Your child may have plenty to say about a story you’ve read together but find it difficult to read the same story independently.">
    <Signs title="Reading">
      <li>Lose their place or read slowly and hesitantly.</li>
      <li>Find it difficult to sound out unfamiliar words.</li>
      <li>Guess at words, miss some out or add words that aren’t there.</li>
      <li>Read aloud with little or no expression.</li>
      <li>Struggle to remember or understand what they’ve just read.</li>
    </Signs>
    <Signs title="Speaking and writing">
      <li>Have a history of delayed speech or speech difficulties and find it hard to recognise rhymes.</li>
      <li>Express themselves more easily in speech than in writing.</li>
      <li>Spell words as they sound.</li>
      <li>Confuse similar letters such as p, b and q.</li>
      <li>Find handwriting, grammar or punctuation difficult.</li>
    </Signs>
    <Signs title="Memory and concentration">
      <li>Find it hard to follow instructions.</li>
      <li>Struggle to recall facts.</li>
      <li>Find it difficult to do more than one thing at a time.</li>
      <li>Take a long time to complete their work.</li>
    </Signs>
    <Signs title="Everyday activities">
      <li>Confuse left and right.</li>
      <li>Find it difficult to organise their belongings or work.</li>
      <li>Have difficulties with coordination.</li>
      <li>Struggle with timekeeping.</li>
    </Signs>
  </Guide>;
}
