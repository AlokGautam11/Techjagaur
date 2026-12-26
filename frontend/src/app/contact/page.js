import ContactForm from '@/components/ContactForm';
import ContactInfo from '@/components/ContactInfo';
import { FAQSection } from '@/components/HomeSections';
export const metadata = {
  title: 'Contact & Campus Visit in Rewa 486001',
  description: 'Visit TechJaguar Academy in Azad Nagar, opposite Bajrang Nagar Gate, Rewa, MP 486001. Call +91 96308 57026 about coding, AI and cybersecurity programs.',
  alternates: {
    canonical: '/contact'
  }
};
export default async function ContactPage({
  searchParams
}) {
  const query = await searchParams;
  return <main><section className="page-hero contact-hero"><div className="container"><span className="eyebrow">Every great journey starts with a hello</span><h1>Your questions.<br />Our kind of conversation.</h1><p>Choosing what comes next is a big decision.<br />Let’s make it a little easier, together.</p></div></section><section className="section"><div className="container contact-grid"><ContactInfo /><ContactForm key={query.course || "general"} initialCourse={typeof query.course === "string" ? query.course : "Help me choose"} /></div></section><FAQSection /></main>;
}
