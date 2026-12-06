import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, GitHub, ArrowUpRight, Send } from "react-feather";
import emailjs from "@emailjs/browser";
import SectionHeader from "../ui/SectionHeader";
import { profile, sectionNo } from "../../content/portfolio";

interface FormData {
  name: string;
  email: string;
  title: string;
  message: string;
}

interface SubmissionState {
  isLoading: boolean;
  isSuccess: boolean;
  error: string | null;
}

const handle = (url?: string) =>
  (url ?? "").replace(/^https?:\/\/(www\.)?[^/]+\//, "").replace(/\/$/, "");

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: handle(profile.linkedin),
    href: profile.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: handle(profile.github),
    href: profile.github,
    icon: GitHub,
    external: true,
  },
].filter((c) => !!c.href);

const inputClass =
  "w-full rounded-xl border border-line bg-surface-2/60 px-4 py-3 text-[15px] text-fg placeholder:text-subtle transition-colors focus:border-accent focus:bg-surface focus:outline-none focus:ring-4 focus:ring-accent-soft disabled:opacity-60";
const labelClass =
  "mb-2 block text-[13px] font-medium text-muted";

const ContactSection = () => {
  const form = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    title: "",
    message: "",
  });

  const [submissionState, setSubmissionState] = useState<SubmissionState>({
    isLoading: false,
    isSuccess: false,
    error: null,
  });

  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.current) return;

    setSubmissionState({ isLoading: true, isSuccess: false, error: null });

    try {
      await emailjs.sendForm(
        "service_bdy0km4",
        "template_5hvnavi",
        form.current,
        {
          publicKey: "0vTLwyBYfsSlek_LW",
        },
      );

      setSubmissionState({ isLoading: false, isSuccess: true, error: null });

      // Reset form after successful submission
      setFormData({
        name: "",
        email: "",
        title: "",
        message: "",
      });

      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmissionState((prev) => ({ ...prev, isSuccess: false }));
      }, 5000);
    } catch (error: any) {
      console.log("FAILED...", error?.text || error);
      setSubmissionState({
        isLoading: false,
        isSuccess: false,
        error:
          "Failed to send message. Please try again or contact me directly.",
      });
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <section id="contact" className="section-y">
      <div className="page-container">
        <SectionHeader
          index={sectionNo(5)}
          eyebrow="Contact"
          title="Let's build something"
          accent="bigger, together."
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Left — intro + channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-10"
          >
            <p className="max-w-md text-lg leading-relaxed text-muted">
              I'm always up for new opportunities, product strategy, or a good
              conversation about the future of AI.
            </p>

            <ul className="divide-y divide-line border-y border-line">
              {channels.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 py-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-subtle">
                        {label}
                      </span>
                      <span className="mt-0.5 block truncate text-[15px] font-medium text-fg">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="card p-6 sm:p-8"
          >
            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Johnny Appleseed"
                    required
                    disabled={submissionState.isLoading}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="johnny@example.com"
                    required
                    disabled={submissionState.isLoading}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="title" className={labelClass}>
                  Subject
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Product strategy, collaboration, or just hello"
                  required
                  disabled={submissionState.isLoading}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your project..."
                  required
                  disabled={submissionState.isLoading}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div aria-live="polite">
                {submissionState.isSuccess && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
                  >
                    Message sent — I'll get back to you soon.
                  </motion.p>
                )}
                {submissionState.error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300"
                  >
                    {submissionState.error}
                  </motion.p>
                )}
              </div>

              <button
                type="submit"
                disabled={submissionState.isLoading}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-bg transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submissionState.isLoading ? "Sending..." : "Send message"}
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
