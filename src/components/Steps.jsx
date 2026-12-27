/** Numbered steps, for work that happens in this order. */
export function Steps({ steps, className = "" }) {
  return (
    <ol className={`grid gap-x-10 gap-y-12 sm:grid-cols-2 ${className}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="rise border-t-2 border-current pt-5">
          <span className="text-[2.6rem] font-extrabold leading-none [font-stretch:66%]" aria-hidden="true">{i + 1}</span>
          <h3 className="heading mt-4">{s.title}</h3>
          <p className="mt-2 max-w-[40ch] opacity-90">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
