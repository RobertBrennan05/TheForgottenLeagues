import "./globals.css";
import type {Viewport} from 'next'
import { DM_Sans } from '@next/font/google'

const DmSans = DM_Sans({
  weight:['400', '700'],
  variable: '--font-DM',
})
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  userScalable: false,
};

export default function RootLayout({ 
    children 
}: { 
    children: React.ReactNode 
}) {
      return (
        <html lang="eng">
          <head>
            <link rel="manifest" href="/manifest.json" />
            <meta name="apple-mobile-web-app-capable" content="yes" />
          </head>
         <body className={`${DmSans.variable} font-DM`}>
      {children}
     </body>
   </html>
 );
}

