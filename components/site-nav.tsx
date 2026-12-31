'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
const links=[['About','#about'],['Works','#works'],['Writing','#writing'],['Experience','#experience'],['CV','#cv'],['Contact','#contact']];
export default function SiteNav(){const [open,setOpen]=useState(false);return <header className="site-nav"><Link href="#top" className="nav-mark">NR<span>®</span></Link><nav className="desktop-links">{links.map(([label,href])=><Link key={label} href={href}>{label}</Link>)}</nav><button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X size={19}/>:<Menu size={19}/>}</button>{open&&<nav className="mobile-menu">{links.map(([label,href])=><Link key={label} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}</nav>}</header>}
