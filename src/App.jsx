import React from "react";
import "./App.css";
import { Section } from "./components/templates/section";
import { Title } from "./components/title/Title";
import { resume } from "./data/main.json";

const order = [
  "Professional Summary",
  "Skills",
  "Work Experience",
  "Education",
  "Achievements",
];
export default function App() {
  return (
    <main className="App">
      <Title />
      {order.map((title) => {
        const section = resume.find((item) => item.title === title);
        if (section === undefined) {
          return null;
        }
        return <Section key={title} {...section} />;
      })}
    </main>
  );
}
