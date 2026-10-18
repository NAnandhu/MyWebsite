import React from "react";
import ContactForm from "../Forms/ContactForm";
import PageMotion from "../Animation/PageMotion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="mx-auto mt-28 w-full max-w-[1300px] px-4 sm:px-6"
    >
      <PageMotion>
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 px-6 py-12 sm:px-10 lg:px-12">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Contact
            </p>
            <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Get In Touch<span className="text-blue-400">.</span>
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Let’s build something together. I’m open to full-time roles,
              freelance work, collaborations, and developer opportunities.
            </p>
          </div>

          <div className="mt-10">
            <ContactForm />
          </div>
        </div>
      </PageMotion>
    </section>
  );
};

export default Contact;