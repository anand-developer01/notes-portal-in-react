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
  sourceIndex: number;
  question: string;
  text1: string;
  difficulty: string;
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
  const [copyStatus, setCopyStatus] = useState<{
    key: string;
    message: string;
    copied: boolean;
  } | null>(null);
  const [activeDialog, setActiveDialog] = useState<{
    title: string;
    content: string;
  } | null>(null);

  const copyCode = async (key: string, code: string) => {
    if (!navigator.clipboard?.writeText) {
      setCopyStatus({
        key,
        message: "Clipboard access is unavailable in this browser.",
        copied: false,
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus({ key, message: "Code copied.", copied: true });
    } catch {
      setCopyStatus({
        key,
        message: "Copy failed. Check this page's clipboard permissions.",
        copied: false,
      });
    }
  };

  const toggleLanguage = (language: LanguageKey) => {
    setExpandedLanguage((current) =>
      current === language ? null : language,
    );
  };

  useEffect(() => {
    if (!activeDialog) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveDialog(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeDialog]);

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
          Explore JavaScript coding challenges and compare their solutions
          across JavaScript, Java, and Python.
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
          <article className="polyglot-topic" key={topic.sourceIndex}>
            <div className="polyglot-topic-intro">
              <div className="polyglot-topic-title">
                <span className="polyglot-topic-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>{topic.question}</h2>
                <span className="polyglot-difficulty">{topic.difficulty}</span>
              </div>
            </div>

            <div
              className={`polyglot-solutions${expandedLanguage ? ` focused-${expandedLanguage}` : ""}`}
            >
              {languages.map((language) => {
                const solution = topic[language.key];
                const copyKey = `${topic.sourceIndex}-${language.key}`;
                const isExpanded =
                  expandedLanguage === null ||
                  expandedLanguage === language.key;
                return (
                  <section
                    className={`polyglot-solution ${language.className}${isExpanded ? " is-expanded" : " is-collapsed"}`}
                    key={language.key}
                    aria-label={`${language.label} solution for ${topic.question}`}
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
                        {topic.text1 ? (
                          <button
                            type="button"
                            className="polyglot-question-button"
                            onClick={() =>
                              setActiveDialog({
                                title: `${language.label}: ${topic.question}`,
                                content: topic.text1,
                              })
                            }
                          >
                            View question description
                          </button>
                        ) : null}
                        <div className="polyglot-code-toolbar">
                          <button
                            type="button"
                            className="polyglot-copy-button"
                            aria-label={`Copy entire ${language.label} code for ${topic.question}`}
                            onClick={() => copyCode(copyKey, solution.code)}
                          >
                            {copyStatus?.key === copyKey
                              ? copyStatus.copied
                                ? "Copied!"
                                : "Copy failed"
                              : "Copy code"}
                          </button>
                          {copyStatus?.key === copyKey ? (
                            <span
                              className="polyglot-copy-status"
                              role="status"
                            >
                              {copyStatus.message}
                            </span>
                          ) : null}
                        </div>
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

      {activeDialog ? (
        <div
          className="polyglot-dialog-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveDialog(null);
          }}
        >
          <section
            className="polyglot-question-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="polyglot-question-dialog-title"
          >
            <div className="polyglot-question-dialog-header">
              <h2 id="polyglot-question-dialog-title">{activeDialog.title}</h2>
              <button
                type="button"
                aria-label="Close question description"
                onClick={() => setActiveDialog(null)}
              >
                Close
              </button>
            </div>
            <div
              className="polyglot-question-description"
              dangerouslySetInnerHTML={{ __html: activeDialog.content }}
            />
          </section>
        </div>
      ) : null}
    </main>
  );
};

export default PolyglotPractice;
