"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isValid =
    name.trim().length > 0 &&
    email.trim().includes("@") &&
    message.trim().length > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="site-container px-6 pt-[180px] pb-6 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:pt-[200px] min-[1200px]:pb-12 border-b border-black/10">
        <motion.div
          initial={{ opacity: 0.001, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          <h1 className="type-h1 text-left">
            SEND A
            <br />
            MESSAGE
          </h1>
          <h3
            className="type-h3 max-w-[920px] leading-[1.15em]"
            style={{ color: "rgba(0, 0, 0, 0.5)" }}
          >
            For project inquiries, collaborations, or additional portfolio materials, please use the form below.
          </h3>
        </motion.div>
      </section>

      {/* Two-Column Contact Section */}
      <section className="site-container px-6 pt-6 pb-[160px] min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:pt-12 min-[1200px]:pb-[160px]">
        <motion.div
          initial={{ opacity: 0.001, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-10 min-[810px]:flex-row min-[810px]:items-start min-[810px]:justify-between"
        >
          {/* Left: Email */}
          <div className="flex flex-col gap-3 shrink-0">
            <span className="type-meta">Email me at</span>
            <a
              href="mailto:47thgreatt@gmail.com"
              className="type-brand hover:opacity-50 transition-opacity"
            >
              47thegreatt@gmail.com
            </a>
          </div>

          {/* Right: Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 w-full min-[810px]:max-w-[792px]"
          >
            <input
              type="text"
              name="Name"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Kabiru Podolski"
              className="w-full bg-[#cccccc] px-[30px] py-[20px] text-[18px] text-black placeholder:text-black/75 outline-none rounded-none border-none focus:ring-1 focus:ring-black"
            />

            <input
              type="email"
              name="Email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="kabiru@gmail.com"
              className="w-full bg-[#cccccc] px-[30px] py-[20px] text-[18px] text-black placeholder:text-black/75 outline-none rounded-none border-none focus:ring-1 focus:ring-black"
            />

            <textarea
              name="Message"
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Enter the message..."
              className="w-full h-[180px] resize-none bg-[#cccccc] px-[30px] py-[20px] text-[18px] text-black placeholder:text-black/75 outline-none rounded-none border-none focus:ring-1 focus:ring-black"
            />

            <button
              type="submit"
              disabled={!isValid}
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 500,
                fontSize: 20,
              }}
              className="w-full h-[80px] bg-black text-white rounded-none transition-opacity duration-200 disabled:opacity-70 hover:opacity-90"
            >
              {submitted ? "Message Sent!" : "Send It!"}
            </button>
          </form>
        </motion.div>
      </section>

      <Footer showHeadlineCta={false} />
    </div>
  );
}
