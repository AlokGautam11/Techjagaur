import './globals.css';
import './refined-theme.css';
import './showcase.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OfferBanner from '@/components/OfferBanner';
import { AcademyProvider } from '@/components/AcademyProvider';
import { getAcademyData } from '@/lib/academy-data';
export const dynamic = 'force-dynamic';
import { site } from '@/lib/preview-data';
export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'TechJaguar Academy Rewa | Coding, AI & Cybersecurity Courses',
    template: '%s | TechJaguar Academy Rewa'
  },
  description: 'Build practical tech skills at TechJaguar Academy in Azad Nagar, Rewa, MP 486001. Explore coding, Python, full stack development, AI and cybersecurity courses.',
  keywords: ['coding classes in Rewa', 'computer institute Rewa', 'Python course Rewa', 'AI course Rewa', 'cybersecurity course Rewa', 'full stack development Rewa', 'TechJaguar Academy'],
  openGraph: {
    title: 'Your future in tech starts in Rewa | TechJaguar Academy',
    description: 'Learn coding, AI and cybersecurity through hands-on projects in Rewa, Madhya Pradesh.',
    locale: 'en_IN',
    type: 'website',
    siteName: site.name,
    images: [{
      url: '/opengraph-image',
      width: 1200,
      height: 630
    }]
  },
  twitter: {
    card: 'summary_large_image'
  },
  verification: {
    google: 'v9dU-_F75FPN1LE26uLKhPm8dRHY9UlqZLphQoMUGSw'
  }
};
export default async function RootLayout({
  children
}) {
  let initialData;
  try {
    initialData = await getAcademyData();
  } catch {
    initialData = {
      courses: [],
      offer: null,
      settings: {
        phone: site.phone,
        email: site.email,
        address: site.address
      },
      error: "Courses are temporarily unavailable."
    };
  }
  return <html lang="en-IN"><body><AcademyProvider initialData={initialData}><a className="skip-link" href="#main-content">Skip to content</a><OfferBanner /><Navbar /><div className="site-content" id="main-content" tabIndex={-1}>{children}</div><Footer /></AcademyProvider></body></html>;
}
