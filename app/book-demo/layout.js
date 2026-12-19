import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";

const URL = `${SITE_URL}/book-demo`;
const TITLE = "Book a Free Demo Class | IT Courses in Chennai | Urbancode";
const DESCRIPTION =
  "Book a free, personalised demo session for an Urbancode course. Choose a preferred date and time for classroom or live online training in Chennai.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Urbancode Edutech",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function BookDemoLayout({ children }) {
  return children;
}
