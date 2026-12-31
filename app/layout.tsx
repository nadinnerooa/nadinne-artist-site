import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
const cormorant=Cormorant_Garamond({subsets:['latin'],variable:'--font-cormorant',weight:['400','500','600','700'],display:'swap'});
const inter=Inter({subsets:['latin'],variable:'--font-inter',display:'swap'});
export const metadata:Metadata={title:'Nadinne Roo’a — Artist, Painter & Poet',description:'The digital archive and creative portfolio of Nadinne Roo’a, Indonesian multidisciplinary artist, painter, and poet.',keywords:['Nadinne Roo’a','Indonesian artist','painter','poet','contemporary art','ITB Fine Arts']};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${cormorant.variable} ${inter.variable}`}>{children}</body></html>}
