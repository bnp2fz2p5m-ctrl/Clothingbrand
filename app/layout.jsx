import "./globals.css";

export const metadata = {
  title: "LOYTH — London",
  description:
    "LOYTH is a London label making premium tracksuit sets and hoodies. Heavyweight cotton, straight-leg cut. Coming soon.",
  openGraph: {
    title: "LOYTH — London",
    description: "Premium tracksuit sets and hoodies. Coming soon.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
