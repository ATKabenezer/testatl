"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="section-title text-center">Contact Us</h2>
        <p className="text-center text-slate-600 mt-3">We'd love to hear from you.</p>
        <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className="mt-10 grid md:grid-cols-2 gap-6">
          <input name="name" placeholder="Your Name" required className="border rounded-lg p-3 w-full"/>
          <input type="email" name="email" placeholder="Your Email" required className="border rounded-lg p-3 w-full"/>
          <input name="phone" placeholder="Phone (optional)" className="border rounded-lg p-3 w-full md:col-span-2"/>
          <textarea name="message" placeholder="Your Message" required className="border rounded-lg p-3 w-full md:col-span-2 h-36"></textarea>
          <div className="md:col-span-2">
            <div className="g-recaptcha" data-sitekey="YOUR_RECAPTCHA_SITE_KEY"></div>
          </div>
          <div className="md:col-span-2 flex items-center justify-between">
            <div className="text-slate-600">info@atltechnology.net.et • Addis Ababa, Ethiopia</div>
            <button className="btn-primary" type="submit">Send Message</button>
          </div>
        </form>
      </div>
    </section>
  );
}