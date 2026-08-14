import "./globals.css";

export const metadata = {
  title: "AliEarns",
  description: "Earn rewards from legitimate online activities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
