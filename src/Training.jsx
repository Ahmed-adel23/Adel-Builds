import { useState } from 'react';
import { LINKS, STRINGS, t } from './content';

/* AI training: what people learn, next to a live before/after of the same
   request. The "after" prompt is split into labelled parts, which is the
   lesson itself. */
export default function Training({ lang }) {
  const [after, setAfter] = useState(false);
  const s = STRINGS.training;
  const demo = after ? s.after : s.before;
  const tabs = [
    { on: false, label: t(s.before.tab, lang) },
    { on: true, label: t(s.after.tab, lang) },
  ];

  return (
    <section id="training" data-theme="light" className="border-t border-line bg-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <div>
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">{t(s.title, lang)}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-secondary">{t(s.text, lang)}</p>
          <ul className="mt-8 border-b border-line">
            {s.topics.map((topic) => (
              <li key={topic.en} className="border-t border-line py-3.5 font-semibold">
                {t(topic, lang)}
              </li>
            ))}
          </ul>
          <a
            href={`${LINKS.whatsapp}?text=${encodeURIComponent(t(s.message, lang))}`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex rounded-lg bg-accent-dark px-6 py-3 font-semibold text-white transition-colors hover:bg-accent"
          >
            {t(s.cta, lang)}
          </a>
        </div>

        <div className="self-center">
          <div className="flex gap-2" role="group" aria-label={t(s.demoLabel, lang)}>
            {tabs.map((tab) => (
              <button
                key={String(tab.on)}
                type="button"
                aria-pressed={after === tab.on}
                onClick={() => setAfter(tab.on)}
                className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  after === tab.on ? 'border-ink bg-ink text-cream' : 'border-line bg-paper text-primary hover:border-accent-dark'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-line bg-paper p-5 md:min-h-[31rem] md:p-6" aria-live="polite">
            <div key={`${after}${lang}`}>
              <div className="chat-in ms-6 rounded-2xl rounded-ee-sm bg-sand p-4 leading-relaxed">
                {demo.prompt.map((part) => (
                  <p key={part.text.en} className={part.label ? 'mt-3 first:mt-0' : ''}>
                    {part.label && (
                      <span className="block text-sm font-semibold text-accent-dark">{t(part.label, lang)}</span>
                    )}
                    {t(part.text, lang)}
                  </p>
                ))}
              </div>
              <div className="chat-in chat-in-late me-6 mt-4 rounded-2xl rounded-es-sm border border-line bg-cream p-4 leading-relaxed whitespace-pre-line">
                {t(demo.reply, lang)}
              </div>
              <p className="chat-in chat-in-last mt-5 text-sm font-semibold text-secondary">{t(demo.note, lang)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
