'use client';

import { useEffect, useState } from 'react';

type Section = {
  id: string;
  label: string;
};

export default function SidebarNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-40% 0px -45% 0px',
        threshold: 0.1,
      },
    );

    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav className="sidebar-shell" aria-label="Page sections">
      <h2>Explore</h2>
      <p className="small">Scroll or click to jump to each section.</p>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} className={active === section.id ? 'active' : ''}>
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
