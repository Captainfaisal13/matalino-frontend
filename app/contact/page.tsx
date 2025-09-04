// app/contact/page.tsx (Next.js 14+ app directory)

import Layout from "@/components/Layout";
import Link from "next/link";

export default function ContactPage() {
  return (
    <Layout>
      <main className="max-w-xl mx-auto px-6 py-12">
        <section className="text-center mb-10">
          <h1 className="text-2xl md:text-3xl mb-2 tracking-tight">
            Contact Us
          </h1>
          <p className="text-gray-600 text-sm md:text-base mb-6">
            Reach out with queries, feedback, or just say hello.
            <br />
            We’re here for you—Monday to Saturday, 11am to 10pm.
          </p>
        </section>

        <section className="mb-8">
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="mb-2 tracking-wide">Store Address</h2>
            <p className="text-gray-700 mb-3 text-sm">
              Plot No 23, Room No 70,
              <br />
              Gate No 6, Malwani Malad (West),
              <br />
              Mumbai – 400095
            </p>
            <div className="my-4 border-t border-gray-200"></div>
            <h2 className="mb-2 tracking-wide">Business Hours</h2>
            <p className="text-gray-700 mb-3 text-sm">
              Monday to Saturday
              <br />
              11am to 10pm
            </p>
            <div className="my-4 border-t border-gray-200"></div>
            <h2 className="mb-2 tracking-wide">Contact Info</h2>
            <p className="text-gray-700 mb-2 text-sm">
              Phone:{" "}
              <a
                href="tel:+919769873457"
                className="hover:underline transition"
              >
                +91 9769873457
              </a>
            </p>
            <p className="text-gray-700 mb-2 text-sm">
              Email:{" "}
              <a
                href="mailto:manzarretail@gmail.com"
                className="hover:underline transition"
              >
                manzarretail@gmail.com
              </a>
            </p>
            <p className="text-gray-700 mb-2 text-sm">Brand: Matalino</p>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="mt-10 text-center">
          <p className="text-gray-700">
            Want to know more, collaborate, or share feedback?
          </p>
          <Link
            href="https://wa.me/919769873457"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block bg-black text-white px-6 py-3 rounded shadow hover:bg-gray-900 transition text-center tracking-widest text-sm"
          >
            Connect on WhatsApp
          </Link>
        </section>
      </main>
    </Layout>
  );
}
