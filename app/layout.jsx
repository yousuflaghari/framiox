import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import "./globals.css";
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
