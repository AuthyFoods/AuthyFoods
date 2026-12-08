import { Nunito } from "next/font/google";
import "./globals.css";

// Rounded font that matches the lettering in the logo
const nunito = Nunito({ subsets: ["latin"], variable: "--font-logo" });

export const metadata = {
  title: "Authy Foods | Zero Sugar, Pure Superfoods",
  description:
    "Nutritious, delicious and naturally energizing meals and healthy treats made from real, high-quality superfoods.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
