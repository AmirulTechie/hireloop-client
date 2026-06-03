import { Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
export const metadata = {
  title: {
    template: "%s — HireLoop",
    default: "HireLoop",
  },
  description: "The AI-native career platform.",
};

export default function RootLayout({ children }) {
  return (
    <html
      data-theme="black"
     lang="en" className={manrope.variable} suppressHydrationWarning>
      <body>
        <Toaster></Toaster>
        {children}
      </body>
    </html>
  );
}