'use client';
// Von der Engine geschrieben (Builddu, Phase D4). Nicht von Hand ändern: ein neuer Build schreibt die Datei neu.
// Schließt das Menü nach einem Klick auf einen seiner Links (auch bei einem Sprung auf derselben Seite) und mit Escape.
// Ohne JavaScript bleibt das Menü bedienbar: <details> öffnet und schließt sich selbst.
// Misst außerdem die volle Navigation: schneidet sie etwas ab, steht stattdessen das Menü (Klasse sh-compact am Kopf).
import { useEffect, useRef } from 'react';

function fitNav(h: HTMLElement): void {
  const bar = h.querySelector('.sh-bar');
  const nav = h.querySelector('.sh-nav');
  const brand = h.querySelector('.sh-brand-text');
  if (!bar || !nav) return;
  h.classList.remove('sh-compact');
  if (getComputedStyle(nav).display === 'none') return;
  const last = nav.lastElementChild;
  const cut = nav.scrollWidth > nav.clientWidth || bar.scrollWidth > bar.clientWidth || (last !== null && last.getBoundingClientRect().right > nav.getBoundingClientRect().right + 0.5) || (brand !== null && brand.scrollWidth > brand.clientWidth);
  if (cut) h.classList.add('sh-compact');
}

export function SiteMenuCloser() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const header = ref.current?.closest('header');
    if (!header) return;
    const fit = () => fitNav(header);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(header);
    void document.fonts.ready.then(fit);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const menu = ref.current?.closest('details');
    if (!menu) return;
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest('a')) menu.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary')?.focus();
      }
    };
    menu.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      menu.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);
  return <span ref={ref} hidden />;
}
