"use client";
import * as ui from "@/components/styles";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { mainNav } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/93 border-b border-ink/10 backdrop-blur-[16px] shadow-[0_1px_0_rgba(255,255,255,.5)]">
      <div
        className={`${ui.shell} grid grid-cols-[175px_1fr_auto] tablet:grid-cols-[1fr_auto] items-center min-h-[68px] phone:min-h-[60px] gap-4`}
      >
        <Link href="/" className="block" aria-label="Accord Expo home">
          <Image
            className="w-40 h-auto object-contain"
            src="/brand/accord-expo-logo-transparent.png"
            width={1400}
            height={391}
            alt="Accord Expo"
            priority
          />
        </Link>
        <nav
          className="flex justify-center gap-[clamp(8px,1.1vw,18px)] tablet:hidden [&_a]:text-[12px] [&_a]:font-[750] [&_a]:py-2 [&_a]:px-[.15rem] [&_a]:border-b-2 [&_a]:border-transparent [&_a:hover]:border-brand"
          aria-label="Primary navigation"
        >
          {mainNav.map((i) => (
            <Link key={i.href} href={i.href}>
              {i.label}
            </Link>
          ))}
        </nav>
        <Link
          className={`${ui.btn} ${ui.btnPrimary} tablet:hidden`}
          href="/enquiry"
        >
          Start an enquiry
        </Link>
        <button
          className="hidden tablet:flex justify-self-end bg-ink text-white size-12 items-center justify-center"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav
        className={`hidden tablet:grid transition-[max-height] duration-300 ease-[ease] tablet:bg-white [&_a]:px-5 [&_a]:py-4 [&_a]:border-b [&_a]:border-line tablet:[&_a]:font-[750] ${open ? "max-h-[calc(100dvh-60px)] overflow-auto border-t border-line" : "max-h-0 overflow-hidden"}`}
        aria-label="Mobile navigation"
        inert={!open}
      >
        {mainNav.map((i) => (
          <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>
            {i.label}
          </Link>
        ))}
        <Link href="/enquiry" onClick={() => setOpen(false)}>
          Start an enquiry
        </Link>
      </nav>
    </header>
  );
}
