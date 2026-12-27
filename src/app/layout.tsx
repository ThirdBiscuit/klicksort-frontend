import type { Metadata } from "next";
import { Gabarito, Mukta } from "next/font/google";
import "./globals.css";

const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin", "latin-ext"],
  adjustFontFallback: false,
});

// Only for Hindi, so it is not worth preloading
const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["devanagari", "latin"],
  weight: ["500", "600"],
  preload: false,
});

export const metadata: Metadata = {
  title: "KlickSort: every guest gets their own photos",
  description:
    "Send one link. Each guest takes a selfie and gets the photos they’re in. From ₹199 an event.",
};

// Puts the saved theme on the page before the first paint
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${gabarito.variable} ${mukta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {/* A size container, so cqw is the page's width without the scrollbar */}
        <div className="@container relative overflow-x-clip bg-bg font-sans text-body text-ink antialiased">
          {children}
        </div>
      </body>
    </html>
  );
}
