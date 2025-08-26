import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "ERMS - 2547101_Ex10",
  description: "Exam Result Management System Demo in Next.js App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* no bg class here */}
      <body>
        <Navbar />
        <main className="max-w-7xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
