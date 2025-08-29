import "./../styles/globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import Script from "next/script";

export const metadata = {
  title: "ATL Technology",
  description: "Cybersecurity, Networking, Data Center & Consulting in Addis Ababa, Ethiopia."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script src="https://www.google.com/recaptcha/api.js" async defer />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}