import { ContourField, SCENE_NUMBERS, SCENE_RINGS } from './ContourField';

/* The Code Window scene: a warm dark contour-map backdrop with a large
   code-editor window at its centre. This is what the hero portrait
   dissolves into; the scroll then zooms through the editor frame.
   Syntax colours are hand-set in the site's warm palette — orange
   keywords, cream identifiers, amber strings, muted punctuation. */

const kw = 'text-[#f08c4a]'; /* keyword */
const prop = 'text-[#f4efe4]'; /* property / identifier */
const str = 'text-[#dfa95c]'; /* string */
const lit = 'text-[#e8590c]'; /* literal (boolean) */
const punct = 'text-[#9a8f7d]'; /* punctuation */
const comment = 'text-[#7a7264] italic';

const LINES = [
  <span className={comment}>{'// I build systems that actually work.'}</span>,
  <>
    <span className={kw}>const</span> <span className={prop}>developer</span>{' '}
    <span className={punct}>= {'{'}</span>
  </>,
  <>
    {'  '}
    <span className={prop}>name</span>
    <span className={punct}>:</span> <span className={str}>"Ahmed Adel"</span>
    <span className={punct}>,</span>
  </>,
  <>
    {'  '}
    <span className={prop}>role</span>
    <span className={punct}>:</span> <span className={str}>"Full-Stack Developer"</span>
    <span className={punct}>,</span>
  </>,
  <>
    {'  '}
    <span className={prop}>stack</span>
    <span className={punct}>: [</span>
    <span className={str}>"React"</span>
    <span className={punct}>, </span>
    <span className={str}>"TypeScript"</span>
    <span className={punct}>],</span>
  </>,
  <>
    {'  '}
    <span className={prop}>backend</span>
    <span className={punct}>: [</span>
    <span className={str}>"Node.js"</span>
    <span className={punct}>, </span>
    <span className={str}>"Express"</span>
    <span className={punct}>],</span>
  </>,
  <>
    {'  '}
    <span className={prop}>databases</span>
    <span className={punct}>: [</span>
    <span className={str}>"MongoDB"</span>
    <span className={punct}>, </span>
    <span className={str}>"MySQL"</span>
    <span className={punct}>],</span>
  </>,
  <>
    {'  '}
    <span className={prop}>builds</span>
    <span className={punct}>: [</span>
  </>,
  <>
    {'    '}
    <span className={str}>"EdTech platforms"</span>
    <span className={punct}>,</span>
  </>,
  <>
    {'    '}
    <span className={str}>"Internal systems"</span>
    <span className={punct}>,</span>
  </>,
  <>
    {'  '}
    <span className={punct}>],</span>
  </>,
  <>
    {'  '}
    <span className={prop}>learners</span>
    <span className={punct}>:</span> <span className={str}>"15,000+"</span>
    <span className={punct}>,</span>
  </>,
  <>
    {'  '}
    <span className={prop}>coffee</span>
    <span className={punct}>:</span> <span className={lit}>true</span>
    <span className={punct}>,</span>
  </>,
  <span className={punct}>{'};'}</span>,
  <span>{' '}</span>,
  <>
    <span className={kw}>export default</span> <span className={prop}>developer</span>
    <span className={punct}>;</span>
  </>,
];

const CHIPS = [
  { label: 'React 19', className: '-top-5 left-2 md:-left-12', delay: false, hide: '' },
  { label: 'Next.js', className: 'top-20 -right-2 md:-right-14', delay: true, hide: 'max-sm:hidden' },
  { label: 'Node.js', className: '-bottom-5 left-8', delay: true, hide: '' },
  { label: 'MongoDB', className: 'bottom-16 -right-2 md:-right-12', delay: false, hide: '' },
  { label: 'TypeScript', className: '-bottom-6 right-20', delay: true, hide: 'max-md:hidden' },
];

export default function CodeWindow({ className = '' }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#171310] ${className}`} dir="ltr">
      {/* glowing contour map backdrop */}
      <div className="contour-layer text-[#e8590c]">
        <ContourField rings={SCENE_RINGS} numbers={SCENE_NUMBERS} className="opacity-[0.14]" />
      </div>
      {/* restrained orange glow behind the window */}
      <div
        className="absolute left-1/2 top-1/2 h-[78vmin] w-[78vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(232,89,12,0.20) 0%, rgba(232,89,12,0.07) 45%, transparent 68%)',
        }}
        aria-hidden="true"
      />
      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 52%, rgba(10,8,6,0.6) 100%)',
        }}
        aria-hidden="true"
      />

      {/* editor window + floating skill chips */}
      <div className="absolute inset-0 flex items-center justify-center px-5 pb-16 pt-10 md:pb-20">
        <div className="relative w-full max-w-[640px]">
          {CHIPS.map((chip) => (
            <span
              key={chip.label}
              className={`float-slow ${chip.delay ? 'float-delayed' : ''} ${chip.hide} absolute z-10 flex items-center gap-2 rounded-full border border-white/15 bg-[#241d17]/90 px-3.5 py-1.5 text-xs font-semibold text-[#f4efe4] shadow-lg backdrop-blur ${chip.className}`}
              aria-hidden="true"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#e8590c]" />
              {chip.label}
            </span>
          ))}

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1e1a16]/95 shadow-[0_40px_90px_rgba(0,0,0,0.55)]">
            {/* title bar */}
            <div className="flex h-11 items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4">
              <span className="h-3 w-3 rounded-full bg-[#b3543f]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-[#c99a3c]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-[#7d8c5c]" aria-hidden="true" />
              <div className="ml-3 flex items-center gap-1 font-mono text-xs">
                <span className="flex items-center gap-2 rounded-md bg-white/[0.07] px-3 py-1 text-[#f4efe4]">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#e8590c]" aria-hidden="true" />
                  adel-builds.tsx
                </span>
                <span className="hidden px-3 py-1 text-[#9a8f7d] sm:inline">stack.json</span>
              </div>
            </div>
            {/* code */}
            <div className="flex px-4 py-4 font-mono text-[12.5px] leading-5 sm:text-[13.5px] md:px-5 md:py-5 md:text-[15px] md:leading-7">
              <div className="select-none pr-4 text-right text-[#57534a]" aria-hidden="true">
                {LINES.map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <pre className="overflow-hidden whitespace-pre text-[#f4efe4]">
                {LINES.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
