"use client";
import { Children, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Props = {
  intro: ReactNode;
  label: string;
  names: string[];
  children: ReactNode;
};

export default function Gallery({ intro, label, names, children }: Props) {
  const [active, select] = useState(0);
  const panels = Children.toArray(children);
  return (
    <section id="projects">
      <div className="index">
        {intro}
        <h2>{label}</h2>
        <div role="group" aria-label={label} className="choices">
          {names.map((name, i) => (
            <button
              key={name}
              aria-pressed={i === active}
              onClick={() => select(i)}
            >
              <span>0{i + 1}</span>
              {name}
              <ArrowRight aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="preview">
        {panels[active]}
      </div>
    </section>
  );
}
