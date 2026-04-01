import '../styles/globals.css'; // أضف هذا السطر في أول الملف

export const metadata = {
  title: "Dream Deals | عروض الأحلام",
  description: "Premium Deals Web App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-dark text-textlight">{children}</body>
    </html>
  );
}