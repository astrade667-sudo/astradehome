import type { Metadata } from "next";
import Image from "next/image";
import { Inter } from "next/font/google";
import Script from "next/script";
import FloatingTelegram from "@/components/floating-telegram";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ASTrader - Trusted Platform for Trading with Low Brokerage",
  description:
    "Trading should be simple, transparent, and built for your success. AS Traders makes it easy with low brokerage, tax-free guidance, and trusted experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
            s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
            (window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2337421310413826');
            fbq('track', 'PageView');
          `}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zujckfuann");
          `}
        </Script>
        {children}
        <noscript>
          <Image
            src="https://www.facebook.com/tr?id=2337421310413826&ev=PageView&noscript=1"
            alt=""
            width={1}
            height={1}
            unoptimized
            style={{ display: "none" }}
          />
        </noscript>
        <FloatingTelegram />
      </body>
    </html>
  );
}
