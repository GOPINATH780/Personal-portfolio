
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  User,
  Phone,
  MessageSquare,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const responseText = await response.text();

let result: {
  success?: boolean;
  error?: string;
  message?: string;
} = {};

try {
  result = responseText ? JSON.parse(responseText) : {};
} catch {
  throw new Error("Server returned an invalid response. Please try again.");
}

if (!response.ok) {
  throw new Error(
    result.error || `Request failed with status ${response.status}.`
  );
}

if (!result.success) {
  throw new Error(result.error || "Message could not be sent.");
}

      setStatus({
        type: "success",
        message: "Message sent successfully! Thank you for contacting me.",
      });

      setFormData({
        name: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-padding contact-section" id="contact">
      <div className="container">
        <motion.div
          className="glass-panel contact-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="project-category">05 / GET IN TOUCH</span>

          <h2>
            Have an Idea?
            <br />
            Let's Build <span>Something Great.</span>
          </h2>

          <p>
            I'm always interested in connecting with people, exploring ideas
            and working on meaningful projects.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="contact-name">Your Name</label>
              <div className="contact-input-wrap">
                <User size={18} />
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </div>
            </div>
                <div className="contact-field">
              <label htmlFor="contact-phone">Phone Number</label>
              <div className="contact-input-wrap">
              <Phone size={17} />
              <input
              id="contact-phone"
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              maxLength={15}
              required
               />
              </div>
           </div>

            

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here... and add your gmail at last"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                maxLength={5000}
                required
              />
            </div>

            {status.message && (
              <div
                className={`contact-status ${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.type === "success" && <CheckCircle2 size={18} />}
                {status.message}
              </div>
            )}

            <button
              type="submit"
              className="primary-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="contact-spinner" size={18} />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                  <ArrowUpRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="contact-socials">
            <a
              href="https://github.com/GOPINATH780"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={15} />
            </a>

            <a
              href="https://www.linkedin.com/in/gopinath-d-117b96263/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
