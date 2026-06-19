import { useState } from "react";
import contactData from "../../data/contactData";
import { submitContactForm } from "../../services/api";
import { SECTION_IDS } from "../../utils/constants";
import SectionTitle from "../common/SectionTitle";

const initialFormState = {
  name: "",
  email: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentState) => ({
      ...currentState,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");

    try {
      const result = await submitContactForm(formData);
      setStatusMessage(result.message || "Your message has been sent successfully.");
      setFormData(initialFormState);
    } catch (error) {
      setStatusMessage(error.message || "Something went wrong while sending your message.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id={SECTION_IDS.contact} className="section-shell">
      <div className="section-container">
        <SectionTitle
          eyebrow="Contact"
          title="Let’s build something useful together."
          description="The form works in demo mode right now and is ready to connect to your Express backend later through an environment variable."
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
                    className="flex items-center gap-4 rounded-[1.5rem] bg-base-200/70 px-5 py-4 transition hover:bg-base-200"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Icon size={18} />
                    </span>
                    <span>
                      <p className="text-sm uppercase tracking-[0.2em] text-base-content/50">{item.label}</p>
                      <p className="mt-1 font-medium text-base-content">{item.value}</p>
                    </span>
                  </a>
                );
              })}
            </div>
          </article>

          <article className="surface-panel rounded-[2rem] p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="label" htmlFor="name">
                  <span className="label-text font-medium">Name</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label" htmlFor="email">
                  <span className="label-text font-medium">Email</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="input input-bordered w-full"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label" htmlFor="message">
                  <span className="label-text font-medium">Message</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="textarea textarea-bordered min-h-36 w-full"
                  placeholder="Tell me about your project, role, or collaboration idea."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-full rounded-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              {statusMessage ? (
                <p className="rounded-2xl bg-base-200 px-4 py-3 text-sm leading-6 text-base-content/70">
                  {statusMessage}
                </p>
              ) : null}
            </form>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Contact;
