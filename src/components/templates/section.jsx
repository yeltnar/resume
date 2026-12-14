import React from "react";
import "./style.css";

const headings = {
  "Professional Summary": "Executive Summary",
  Skills: "Core Competencies",
  "Work Experience": "Professional Experience",
  Achievements: "Accomplishments",
};
const formatDate = (value) => value.replace(/\s*[-–]\s*/g, " – ");

function BulletList({ items, className = "" }) {
  return (
    <ul className={className}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function Competencies({ groups }) {
  return (
    <div className="competencies">
      {groups.map((group) => (
        <div key={group.label}>
          <h3>{group.label}</h3>
          <BulletList items={group.content} />
        </div>
      ))}
    </div>
  );
}

function renderEntry(entry, summary) {
  switch (entry.type) {
    case "plain":
      // Split only sentence boundaries; preserve trailing text and abbreviations.
      return summary === true ? (
        <BulletList
          items={entry.data.flatMap((text) =>
            text.split(/(?<=[.!?])\s+(?=[A-Z])/),
          )}
        />
      ) : (
        entry.data.map((text, index) => <p key={index}>{text}</p>)
      );
    case "label-content":
      return <Competencies groups={entry.data} />;
    case "bullet":
      return <BulletList items={entry.data} className="experience-bullets" />;
    default:
      return (
        <h3 className="dated-entry">
          {formatDate(entry.date)}: {entry.data[0]}
        </h3>
      );
  }
}

export function Section({ title, content, skip }) {
  if (skip === true) {
    return null;
  }
  const achievements = title === "Achievements";
  // The reference places the patent before the achievement award.
  const entries =
    achievements === true
      ? [content[0], content[1], content[3], content[2], content[4]]
      : content;
  return (
    <section className={`section ${title.toLowerCase().replaceAll(" ", "-")}`}>
      <h2>{headings[title] ?? title}</h2>
      {achievements === true ? (
        <BulletList
          items={entries.map((entry) => (
            <>
              <strong>{entry.data[0]}:</strong> <em>{entry.date}</em>
              {entry.description === undefined ? null : ` — ${entry.description}`}
            </>
          ))}
        />
      ) : (
        entries.map((entry, index) => (
          <React.Fragment key={index}>
            {renderEntry(
              entry,
              title === "Professional Summary",
            )}
          </React.Fragment>
        ))
      )}
    </section>
  );
}
