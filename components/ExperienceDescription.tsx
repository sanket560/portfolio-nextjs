import React from 'react';

const ExperienceDescription = ({ desc }: { desc: string }) => {
  if (desc.includes('\n-')) {
    return (
      <div className="text-white-100 text-justify font-semibold">
        {desc.split(/\n\n/).map((section, idx) => {
          const lines = section.split(/\n/).filter(Boolean);
          const header = lines[0];
          const bullets = lines.slice(1).filter(line => line.trim().startsWith('-'));
          return (
            <div key={idx} className="mb-2">
              {header && <div className="font-bold mb-1">{header}</div>}
              {bullets.length > 0 ? (
                <ul className="list-disc ml-6">
                  {bullets.map((b, i) => (
                    <li key={i}>{b.replace(/^\-\s*/, '').trim()}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        })}
      </div>
    );
  }
  return <p className="text-white-100 text-justify font-semibold">{desc}</p>;
};

export default ExperienceDescription;
