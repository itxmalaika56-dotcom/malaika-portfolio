
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Malaika Rehman | Frontend Web Developer Portfolio",

  description:
    "Welcome to Malaika Rehman's professional portfolio. Explore my web development skills, projects, experience and professional background.",

  keywords: [
    "Malaika Rehman",
    "Frontend Web Developer",
    "Web Developer Lahore",
    "Web Development Portfolio",
    "HTML",
    "CSS",
    "JavaScript",
    "Bootstrap",
    "Next.js",
    "React",
    "UI UX Design",
  ],

  authors: [
    {
      name: "Malaika Rehman",
    },
  ],

  creator: "Malaika Rehman",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Malaika Rehman | Web Developer",
    description:
      "Explore my portfolio, web development skills and projects.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
