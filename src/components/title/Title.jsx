import React from "react";
import { contact } from "../../data/main.json";
import "./style.css";

export function Title() {
  const [first, ...last] = contact.name.split(" ");
  return (
    <header className="contact">
      <h1>
        {first} <strong>{last.join(" ")}</strong>
      </h1>
      <div className="subtitle">
        &lt;Senior Software &amp; Platform Engineer&gt;
      </div>
      <div className="contact-links">
        <a href={`mailto:${contact.email}`}>Email: {contact.email}</a>
        <a href={contact.linkedin}>LinkedIn: {contact.linkedin}</a>
        <a href={contact.website.link}>Website: {contact.website.text}</a>
      </div>
    </header>
  );
}
