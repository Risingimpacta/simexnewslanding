import "./globals.css";

export const metadata = {
  title: "SIMEX NEWS - Coming Soon | Premium Crypto News Portal",
  description: "The future of crypto journalism is almost here. Join the waitlist to earn crypto rewards by writing and sharing news.",
  keywords: "crypto news, bitcoin, ethereum, defi, web3, nft, cryptocurrency, coming soon",
  authors: [{ name: "SIMEX NEWS" }],
  openGraph: {
    title: "SIMEX NEWS - Coming Soon",
    description: "The future of crypto journalism is almost here",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}