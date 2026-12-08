import { useEffect, useState } from "react";
import hljs from "highlight.js";
import "highlight.js/styles/github-dark.css";
import { polyglotInterviewPractice } from "../notes-data/polyglot-interview-practice";
import "./PolyglotPractice.css";

type LanguageKey = "javascript" | "java" | "python";

type LanguageSolution = {
  approach: string;
  code: string;
};

type PracticeTopic = {
  name: string;
  difficulty: string;
  definition: string;
  scenario: string;
} & Record<LanguageKey, LanguageSolution>;

const languages: Array<{
  key: LanguageKey;
  label: string;
  className: string;
}> = [
  { key: "javascript", label: "JavaScript", className: "javascript" },
  { key: "java", label: "Java", className: "java" },
  { key: "python", label: "Python", className: "python" },
];

const topics = polyglotInterviewPractice as PracticeTopic[];

const PolyglotPractice = () => {
  const [expandedLanguage, setExpandedLanguage] =
    useState<LanguageKey | null>(null);

  const toggleLanguage = (language: LanguageKey) => {
    setExpandedLanguage((current) =>
      current === language ? null : language,
    );
  };

  useEffect(() => {
    document
      .querySelectorAll<HTMLElement>("#polyglot-practice code[class^='language-']")
      .forEach((code) => {
        if (!code.dataset.highlighted) hljs.highlightElement(code);
      });
  }, [expandedLanguage]);

  return (
    <main className="polyglot-page" id="polyglot-practice">
      <header className="polyglot-header">
        <p className="polyglot-eyebrow">Interview practice · 3 languages</p>
        <h1>Polyglot Coding Practice</h1>
        <p>
          Compare the same interview problem, definition, and real-world
          scenario across JavaScript, Java, and Python.
        </p>
        <p className="polyglot-instructions">
          Select a language to expand it. Select it again to restore the
          three-column comparison.
        </p>
      </header>

      <div
        className={`polyglot-language-headings${expandedLanguage ? ` focused-${expandedLanguage}` : ""}`}
        role="group"
        aria-label="Choose a language column"
      >
        {languages
          .filter(
            (language) =>
              expandedLanguage === null ||
              expandedLanguage === language.key,
          )
          .map((language) => (
            <button
              type="button"
              className={`polyglot-language-heading ${language.className}`}
              key={language.key}
              aria-pressed={expandedLanguage === language.key}
              aria-label={
                expandedLanguage === language.key
                  ? `Collapse ${language.label} and show all languages`
                  : `Expand ${language.label} column`
              }
              onClick={() => toggleLanguage(language.key)}
            >
              {language.label}
            </button>
          ))}
      </div>

      <div className="polyglot-topics">
        {topics.map((topic, index) => (
          <article className="polyglot-topic" key={topic.name}>
            <div className="polyglot-topic-intro">
              <div className="polyglot-topic-title">
                <span className="polyglot-topic-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>{topic.name}</h2>
                <span className="polyglot-difficulty">{topic.difficulty}</span>
              </div>
              <p>{topic.definition}</p>
              <p className="polyglot-scenario">
                <strong>Real-world scenario:</strong> {topic.scenario}
              </p>
            </div>

            <div
              className={`polyglot-solutions${expandedLanguage ? ` focused-${expandedLanguage}` : ""}`}
            >
              {languages.map((language) => {
                const solution = topic[language.key];
                const isExpanded =
                  expandedLanguage === null ||
                  expandedLanguage === language.key;
                return (
                  <section
                    className={`polyglot-solution ${language.className}${isExpanded ? " is-expanded" : " is-collapsed"}`}
                    key={language.key}
                    aria-label={`${language.label} solution for ${topic.name}`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={
                          isExpanded
                            ? `Collapse ${language.label} column`
                            : `Expand ${language.label} column`
                        }
                        onClick={() => toggleLanguage(language.key)}
                      >
                        {language.label}
                      </button>
                    </h3>
                    {isExpanded ? (
                      <>
                        <p className="polyglot-approach">
                          {solution.approach}
                        </p>
                        <pre>
                          <code className={`language-${language.key}`}>
                            {solution.code}
                          </code>
                        </pre>
                      </>
                    ) : null}
                  </section>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default PolyglotPractice;
