// app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "VVF Fashion",
  description: "Thời trang hiện đại",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="bg-neutral-950 text-white min-h-screen">{children}</body>
    </html>
  );
}
