import React from "react";
import { contact } from "../../data/main.json";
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

function ExperienceBullets({ items, continued }) {
  if (continued === false) {
    return <BulletList items={items} className="experience-bullets" />;
  }
  // The reference continues the final job after its first two bullets on page two.
  return (
    <>
      <BulletList items={items.slice(0, 2)} className="experience-bullets" />
      <div className="continuation">
        {contact.name.toUpperCase()} <span>Continued...</span>
      </div>
      <BulletList items={items.slice(2)} className="experience-bullets" />
    </>
  );
}

function competencyRows(group) {
  // Keep the JSON content intact while pairing related skills for the reference layout.
  // Commas inside parenthetical qualifiers belong to a single skill.
  const tokens = group.content.split(/, (?![^()]*\))/);
  switch (group.label) {
    case "Cloud":
      return [
        tokens[0],
        tokens.slice(1, 3).join(" & "),
        tokens.slice(3, 5).join(" & "),
        tokens.slice(5, 7).join(" & "),
        tokens.slice(7, 9).join(" & "),
        tokens[9],
      ];
    case "Languages":
      return [
        tokens[0],
        tokens[3],
        tokens.slice(1, 3).join(" & "),
        ...tokens.slice(4),
      ];
    case "Technologies":
      return [
        [tokens[0], ...tokens.slice(6, 8)]
          .join(", ")
          .replace(", Agile", " & Agile"),
        tokens.slice(1, 3).join(" & "),
        tokens[3],
        tokens.slice(4, 6).join(" & "),
        tokens.slice(8, 10).join(" & "),
        ...tokens.slice(10),
      ];
    default:
      return tokens;
  }
}

function Competencies({ groups }) {
  return (
    <div className="competencies">
      {groups.map((group) => (
        <div key={group.label}>
          <h3>{group.label === "Cloud" ? "Cloud & Platforms" : group.label}</h3>
          <BulletList items={competencyRows(group)} />
        </div>
      ))}
    </div>
  );
}

function renderEntry(entry, continued, summary) {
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
      return <ExperienceBullets items={entry.data} continued={continued} />;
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
  const lastBulletIndex = content
    .map((entry) => entry.type)
    .lastIndexOf("bullet");
  return (
    <section className={`section ${title.toLowerCase().replaceAll(" ", "-")}`}>
      <h2>{headings[title] ?? title}</h2>
      {achievements === true ? (
        <BulletList
          items={entries.map((entry) => `${entry.data[0]}: ${entry.date}`)}
        />
      ) : (
        entries.map((entry, index) => (
          <React.Fragment key={index}>
            {renderEntry(
              entry,
              title === "Work Experience" && index === lastBulletIndex,
              title === "Professional Summary",
            )}
          </React.Fragment>
        ))
      )}
    </section>
  );
}
