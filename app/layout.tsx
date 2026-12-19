import { EB_Garamond } from 'next/font/google';
import { Header, Footer } from '@/components/site';
import './globals.css';

const garamond = EB_Garamond({ subsets: ['latin'], style: ['normal', 'italic'] });
export const metadata = {
  title: { default: 'Dyslexia and dyscalculia assessments in Jersey | For the Love of Learning', template: '%s | For the Love of Learning' },
  description: 'I’m Suzanne Coxshall. I assess children with literacy and numeracy difficulties in St Mary, Jersey. Find out what to expect and how to contact me.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return <html lang="en-GB"><body className={garamond.className}>
    <a className="skip" href="#content">Skip to content</a>
    <Header />
    <main id="content">{children}</main>
    <Footer />
  </body></html>;
}
