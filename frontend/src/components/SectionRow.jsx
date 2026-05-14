import React from 'react';

export default function SectionRow({ title, subtitle, children }) {
  return (
    <section className="section-row">
      <div className="section-row-head">
        <h2 className="section-row-title">{title}</h2>
        {subtitle && <p className="section-row-sub">{subtitle}</p>}
      </div>
      <div className="section-row-scroll">{children}</div>
    </section>
  );
}
