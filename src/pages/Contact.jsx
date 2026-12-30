import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { Mail } from "lucide-react";
import { Clocks } from "../components/Clocks";
import { InstagramIcon, WhatsAppIcon } from "../components/Icons";
import { sizes } from "../content/posters";
import { composeEnquiry, enquiryTypes } from "../lib/enquiry";
import { closedNote, instagramLink, siteConfig, whatsappLink } from "../siteConfig";

const open = siteConfig.takingClients;

const empty = { name: "", organisation: "", website: "", size: "", timeline: "", availability: "", message: "" };

const prompts = {
  project: "What do you need, and what should it achieve?",
  poster: "What is it for, who should see it, and what must it say?",
  consultancy: "What is happening in the business, and what would you like to change?",
  business: "What do you have in mind?",
  consultation: "What would you like to talk through?",
  general: "Your message",
};

const fieldsFor = {
  project: ["organisation", "website", "timeline"],
  poster: ["organisation", "size", "timeline"],
  consultancy: ["organisation", "website", "availability"],
  business: ["organisation", "website"],
  consultation: ["availability"],
  general: [],
};

export default function Contact() {
  const [params] = useSearchParams();
  const [type, setType] = useState(enquiryTypes[0].id);
  const [values, setValues] = useState(empty);
  const [sent, setSent] = useState("");
  const form = useRef(null);

  // Links elsewhere on the site can choose the enquiry and name the service.
  useEffect(() => {
    const wanted = params.get("type");
    if (enquiryTypes.some((t) => t.id === wanted)) setType(wanted);
    const service = params.get("service");
    if (open && service) setValues((v) => (v.message ? v : { ...v, message: `I'm interested in: ${service}.\n` }));
  }, [params]);

  const { kind } = enquiryTypes.find((t) => t.id === type);
  const extra = fieldsFor[kind];
  const bind = (key) => ({
    id: key,
    name: key,
    value: values[key],
    onChange: (e) => setValues({ ...values, [key]: e.target.value }),
    className: "field",
  });

  const compose = () => {
    const visible = Object.fromEntries(
      Object.entries(values).filter(([key]) => key === "name" || key === "message" || extra.includes(key)),
    );
    return composeEnquiry(type, visible);
  };

  const submit = (e) => {
    e.preventDefault();
    const link = whatsappLink(compose());
    window.open(link, "_blank", "noopener");
    setSent(link);
  };

  const sendEmail = () => {
    if (!form.current.reportValidity()) return;
    const subject = open ? `Enquiry: ${enquiryTypes.find((t) => t.id === type).label}` : "Message from your website";
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose())}`;
  };

  const book = () => {
    setType("consultation");
    form.current.scrollIntoView();
    document.getElementById("name").focus({ preventScroll: true });
  };

  return (
    <section className="relative overflow-hidden">
      <span className="live light light-a opacity-60 -left-[20%] top-[24rem] h-[60rem] w-[70rem]" />
      <div className="wrap relative grid gap-x-20 gap-y-16 pb-20 pt-12 lg:grid-cols-[1.25fr_1fr] lg:pb-28 lg:pt-20">
      <div>
        <h1 className="display">{open ? <>Tell me what you&rsquo;re working on</> : "Say hello"}</h1>
        <p className="lead mt-6 max-w-[48ch] text-blush">{open
          ? <>Fill this in, then send it by WhatsApp{siteConfig.email && " or email"}. A rough idea is enough to start.</>
          : <>{closedNote}. Questions about an article, a video or Selftrick are welcome.</>}</p>

        <form ref={form} onSubmit={submit} className="glass mt-10 scroll-mt-28 space-y-8 rounded-3xl p-5 sm:p-8">
          {open && <fieldset>
            <legend className="label">What is it about?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {enquiryTypes.map((t) => (
                <button key={t.id} type="button" className="chip" aria-pressed={type === t.id} onClick={() => setType(t.id)}>{t.label}</button>
              ))}
            </div>
          </fieldset>}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="name">Your name</label>
              <input {...bind("name")} required autoComplete="name" />
            </div>
            {extra.includes("organisation") && (
              <div>
                <label className="label" htmlFor="organisation">Business name (optional)</label>
                <input {...bind("organisation")} autoComplete="organization" />
              </div>
            )}
            {extra.includes("website") && (
              <div>
                <label className="label" htmlFor="website">Website or social page (optional)</label>
                <input {...bind("website")} />
              </div>
            )}
            {extra.includes("size") && (
              <div>
                <label className="label" htmlFor="size">Size</label>
                <select {...bind("size")}>
                  <option value="">Not sure yet</option>
                  {sizes.map((s) => <option key={s.name}>{`${s.name} (${s.width} × ${s.height})`}</option>)}
                  <option>Print or another size</option>
                </select>
              </div>
            )}
            {extra.includes("timeline") && (
              <div>
                <label className="label" htmlFor="timeline">When do you need it?</label>
                <select {...bind("timeline")}>
                  <option value="">I&rsquo;m flexible</option>
                  <option>Within a month</option>
                  <option>In one to three months</option>
                  <option>Later than that</option>
                </select>
              </div>
            )}
            {extra.includes("availability") && (
              <div>
                <label className="label" htmlFor="availability">Good times, with your city</label>
                <input {...bind("availability")} placeholder="Weekday mornings, Nairobi" />
              </div>
            )}
          </div>

          <div>
            <label className="label" htmlFor="message">{prompts[kind]}</label>
            <textarea {...bind("message")} required rows={6} />
            {kind === "poster" && <p className="mt-2 text-blush">You can send photos, your logo and examples in the chat afterwards.</p>}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-main"><WhatsAppIcon size={18} /> Continue in WhatsApp</button>
            {siteConfig.email && <button type="button" onClick={sendEmail} className="btn btn-line">Send by email</button>}
          </div>
          <div role="status">
            {sent && (
              <p className="max-w-[52ch]">
                Your message is ready in WhatsApp. Press send there to reach me. If nothing opened,{" "}
                <a href={sent} target="_blank" rel="noopener noreferrer" className="link">open WhatsApp here</a>.
              </p>
            )}
          </div>
        </form>
      </div>

      <aside className="space-y-14 lg:pt-4">
        <Clocks className="max-w-[30rem]" />
        {open && <div>
          <h2 className="heading">Prefer to talk it through?</h2>
          <p className="mt-2 max-w-[42ch] text-blush">Book a consultation and we can work out what you need before you commit to anything.</p>
          {siteConfig.bookingUrl ? (
            <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-5">Book a consultation</a>
          ) : (
            <button type="button" onClick={book} className="btn btn-line mt-5">Book a consultation</button>
          )}
        </div>}
        <div>
          <h2 className="heading">Direct lines</h2>
          <ul className="mt-3 space-y-1">
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 hover:text-peach"><WhatsAppIcon /> WhatsApp</a></li>
            <li><a href={instagramLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 hover:text-peach"><InstagramIcon /> @{siteConfig.instagramHandle}</a></li>
            {siteConfig.email && <li><a href={`mailto:${siteConfig.email}`} className="inline-flex min-h-11 items-center gap-3 hover:text-peach"><Mail size={22} /> {siteConfig.email}</a></li>}
          </ul>
        </div>
      </aside>
      </div>
    </section>
  );
}
