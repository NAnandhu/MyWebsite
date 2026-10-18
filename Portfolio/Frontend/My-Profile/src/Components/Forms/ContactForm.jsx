import React from "react";
import Icons from "../Badge/Icons";

import LinkedIn from "../../assets/Image/LinkedIn.png";
import Instagram from "../../assets/Image/Instagram.png";
import WhatsApp from "../../assets/Image/WhatsApp.png";
import FaceBook from "../../assets/Image/FaceBook.png";
import Phone from "../../assets/Image/Phone.png";
import Email from "../../assets/Image/Email.png";
import Location from "../../assets/Image/location.png";

const ContactForm = () => {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      {/* Left side */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
        <h4 className="text-lg font-semibold text-white">
          Contact Information
        </h4>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Reach out through email, phone, or social media.
        </p>

        <div className="mt-6 space-y-4">
          <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900">
            <Icons Image={Phone} className="h-11 w-11 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Phone
              </p>
              <p className="text-sm font-medium text-white">+91 9074782834</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900">
            <Icons Image={Email} className="h-11 w-11 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Email
              </p>
              <p className="text-sm font-medium text-white">
                anandhun2017@gmail.com
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900">
            <Icons Image={Location} className="h-11 w-11 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Location
              </p>
              <p className="text-sm font-medium leading-6 text-white">
                Perumoozhickal (H), Mutholapuram PO, Elanji, Ernakulam, Kerala
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Social Links
          </p>

          <div className="mt-4 flex flex-wrap gap-4">
            <Icons
              Image={LinkedIn}
              Link="https://www.linkedin.com"
              className="h-14 w-14 rounded-full border border-slate-700 bg-slate-950 p-2 transition-all duration-300 hover:scale-105 hover:border-blue-500"
            />
            <Icons
              Image={FaceBook}
              Link=""
              className="h-14 w-14 rounded-full border border-slate-700 bg-slate-950 p-2 transition-all duration-300 hover:scale-105 hover:border-blue-500"
            />
            <Icons
              Image={Instagram}
              Link=""
              className="h-14 w-14 rounded-full border border-slate-700 bg-slate-950 p-2 transition-all duration-300 hover:scale-105 hover:border-blue-500"
            />
            <Icons
              Image={WhatsApp}
              Link=""
              className="h-14 w-14 rounded-full border border-slate-700 bg-slate-950 p-2 transition-all duration-300 hover:scale-105 hover:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Right side form */}
      <form className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
        <h4 className="text-lg font-semibold text-white">
          Send a Message
        </h4>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Fill out the form and I will get back to you soon.
        </p>

        <div className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Message
            </label>
            <textarea
              rows="6"
              placeholder="Write your message here..."
              className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-cyan-400 hover:shadow-blue-500/30"
            >
              Submit Message
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;