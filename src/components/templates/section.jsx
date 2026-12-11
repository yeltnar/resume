import React from 'react';
import './style.css';

const headings = {'Professional Summary': 'Executive Summary', Skills: 'Core Competencies',
  'Work Experience': 'Professional Experience', Achievements: 'Accomplishments'};
const date = value => value.replace(/\s*[-–]\s*/g, ' – ');
const list = (items, className = '') => className.includes('last-job') ? <>
  {list(items.slice(0, 2), 'experience-bullets')}
  <div className="continuation">ANDREW BRANTLEY <span>Continued...</span></div>
  {list(items.slice(2), 'experience-bullets')}
</> : <ul className={className}>{items.map((item, i) =>
  <li key={i}>{item}</li>)}</ul>;

function competencies(groups) {
  return groups.map(group => {
    // Protect the commas inside parenthetical qualifiers.
    const tokens = group.content.split(/, (?![^()]*\))/);
    let rows;
    if (group.label === 'Cloud') rows = [tokens[0], tokens.slice(1,3).join(' & '),
      tokens.slice(3,5).join(' & '), tokens.slice(5,7).join(' & '),
      tokens.slice(7,9).join(' & '), tokens[9]];
    else if (group.label === 'Languages') rows = [tokens[0], tokens[3],
      tokens.slice(1,3).join(' & '), ...tokens.slice(4)];
    else rows = [ [tokens[0], ...tokens.slice(6,8)].join(', ').replace(', Agile', ' & Agile'),
      tokens.slice(1,3).join(' & '), tokens[3], tokens.slice(4,6).join(' & '),
      tokens.slice(8,10).join(' & '), ...tokens.slice(10)];
    return <div key={group.label}><h3>{group.label === 'Cloud' ? 'Cloud & Platforms' : group.label}</h3>{list(rows)}</div>;
  });
}

export function Section({title, content, skip}) {
  if (skip) return null;
  const achievements = title === 'Achievements';
  const entries = achievements ? [content[0], content[1], content[3], content[2], content[4]] : content;
  return <section className={`section ${title.toLowerCase().replaceAll(' ', '-')}`}>
    <h2>{headings[title] || title}</h2>
    {achievements ? list(entries.map(entry => `${entry.data[0]}: ${entry.date}`)) :
      entries.map((entry, i) => {
        if (entry.type === 'plain') return <React.Fragment key={i}>{list(entry.data.flatMap(text => text.match(/[^.!?]+[.!?]+(?:\s|$)/g).map(s => s.trim())))}</React.Fragment>;
        if (entry.type === 'label-content') return <div className="competencies" key={i}>{competencies(entry.data)}</div>;
        if (entry.type === 'bullet') return <React.Fragment key={i}>{list(entry.data, i === 5 ? 'experience-bullets last-job' : 'experience-bullets')}</React.Fragment>;
        return <h3 className="dated-entry" key={i}>{date(entry.date)}: {entry.data[0]}</h3>;
      })}
  </section>;
}
