import { useState, useEffect } from "react";
import contactData from "../../data/contactData";
import { SECTION_IDS } from "../../utils/constants";
import ScrollReveal from "../common/ScrollReveal";
import SectionTitle from "../common/SectionTitle";
import { useContactForm } from "../../hooks/useContactForm";

const initialFormState = {
  name: "",
  email: "",
  message: "",
  honeypot: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const { submit, status, errorMsg, reset } = useContactForm();

  useEffect(() => {
    if (status === "success") {
      setFormData(initialFormState);
    }
  }, [status]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentState) => ({
      ...currentState,
      [name]: value,
    }));
    if (status === "error" || status === "success") {
      reset();
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await submit(formData);
  }

  return (
    <section id={SECTION_IDS.contact} className="section-shell">
      <ScrollReveal variant="blur-in">
      <div className="section-container">
        <SectionTitle
          eyebrow="Contact"
          title="Let’s build something useful together."
          description="Send me a message directly, and I'll get back to you as soon as possible."
        />

        <div className="section-grid gap-8">
          <article className="surface-panel rounded-[2rem] p-8">
            <div className="space-y-4">
              {contactData.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center gap-4 rounded-[1.5rem] bg-surface/50 px-5 py-4 transition hover:bg-surface/75"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Icon size={18} />
                    </span>
                    <span>
                      <p className="text-sm uppercase tracking-[0.2em] text-ink-muted/80">{item.label}</p>
                      <p className="mt-1 font-medium text-ink">{item.value}</p>
                    </span>
                  </a>
                );
              })}
            </div>
          </article>

          <article className="surface-panel rounded-[2rem] p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div style={{ display: "none" }}>
                <label htmlFor="honeypot">Do not fill this out</label>
                <input
                  id="honeypot"
                  name="honeypot"
                  type="text"
                  value={formData.honeypot}
                  onChange={handleChange}
                  tabIndex="-1"
                  autoComplete="off"
                />
              </div>

              <div>
                <label className="label" htmlFor="name">
                  <span className="label-text font-medium text-ink">Name</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="input border border-white/20 bg-surface/50 text-ink focus:border-accent focus:outline-none w-full"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label" htmlFor="email">
                  <span className="label-text font-medium text-ink">Email</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="input border border-white/20 bg-surface/50 text-ink focus:border-accent focus:outline-none w-full"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label" htmlFor="message">
                  <span className="label-text font-medium text-ink">Message</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="textarea border border-white/20 bg-surface/50 text-ink focus:border-accent focus:outline-none min-h-36 w-full"
                  placeholder="Tell me about your project, role, or collaboration idea."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button 
                type="submit" 
                className="btn bg-accent text-bg border-none hover:bg-accent/80 w-full rounded-full font-medium" 
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p className="rounded-2xl bg-surface/50 px-4 py-3 text-sm leading-6 text-accent">
                  Your message has been sent successfully.
                </p>
              )}
              
              {status === "error" && (
                <p className="rounded-2xl bg-surface/50 px-4 py-3 text-sm leading-6 text-red-400">
                  {errorMsg}
                </p>
              )}
            </form>
          </article>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}

export default Contact;
