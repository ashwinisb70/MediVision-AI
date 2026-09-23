import { useState } from "react";
import { ArrowRight, Info, Mail, MessageSquareText, UserRound } from "lucide-react";
import Button from "../components/ui/Button";
import Field from "../components/ui/Field";
import { useToast } from "../context/ToastContext";
import { CONTACT_EMAIL } from "../config";

/**
 * There is no contact endpoint in the backend. If CONTACT_EMAIL is set in
 * src/config.js the form opens the visitor's email app; otherwise it says
 * plainly that messaging isn't connected yet.
 */
function Contact() {
  const toast = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const update = (e) => {
    setErrors((x) => ({ ...x, [e.target.name]: undefined }));
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    if (CONTACT_EMAIL) {
      const subject = encodeURIComponent(`MediVision AI — message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      toast.success("Opening your email app", "Send the pre-filled email to reach us.");
    } else {
      toast.info("Message not sent", "The contact form isn't connected to a messaging service yet.");
    }
  }

  return (
    <section className="bg-hero-wash">
      <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-brand">Contact</p>
          <h1 className="mt-3 text-[36px] leading-[1.1] font-extrabold sm:text-[48px]">Let's Connect</h1>
          <p className="mt-5 max-w-md text-base leading-8 text-body">
            Questions about MediVision AI, feedback on your experience, or ideas for what we should
            build next — we'd love to hear from you.
          </p>
          <div className="mt-8 flex max-w-md gap-3 rounded-2xl border border-line bg-surface p-4 text-sm leading-6 text-muted">
            <Info size={18} className="mt-0.5 shrink-0 text-brand" />
            For medical emergencies, contact your local emergency number immediately. MediVision AI
            can't respond to urgent health concerns.
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-6 sm:p-8">
          <Field label="Name" name="name" icon={UserRound} placeholder="Your full name" value={form.name} onChange={update} error={errors.name} />
          <Field label="Email" name="email" type="email" icon={Mail} placeholder="you@example.com" value={form.email} onChange={update} error={errors.email} />
          <div>
            <label htmlFor="message" className="mb-1.5 block text-[13px] font-semibold text-ink">Message</label>
            <div className={`field h-auto items-start py-3 ${errors.message ? "!border-danger" : ""}`}>
              <MessageSquareText size={17} className="mt-0.5 shrink-0 text-muted" />
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={update}
                placeholder="How can we help?"
                className="w-full resize-none bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
            </div>
            {errors.message && <p className="mt-1.5 text-xs font-medium text-danger">{errors.message}</p>}
          </div>
          <Button type="submit" size="lg" className="w-full" iconRight={ArrowRight}>Send Message</Button>
          {!CONTACT_EMAIL && (
            <p className="text-center text-xs text-muted">
              Messaging isn't connected to a server yet, so messages can't be delivered.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
