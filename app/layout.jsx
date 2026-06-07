import "./globals.css";

export const metadata = {
  title: "OnPrem Services | Hybrid Infrastructure Catalog",
  description:
    "Canadian hybrid infrastructure, Fortinet edge, rack/server bring-up, AWS connectivity, BGP integration, and managed infrastructure care."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
