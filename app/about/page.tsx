import Layout from "@/components/Layout";
import Image from "next/image";

export default function AboutPage() {
  return (
    <Layout>
      <main className="max-w-3xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <h1 className="text-2xl md:text-3xl mb-2 tracking-tight">
            About Matalino
          </h1>
          <p className="text-gray-600 text-lg md:text-xl mb-6">
            Redefining affordable style for the smart Indian shopper.
          </p>
          <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden mx-auto">
            <Image
              src="/assets/images/matalino.png"
              alt="Matalino - About Us"
              fill
              className="object-contain"
              priority
            />
          </div>
        </section>

        {/* Brand Story */}
        <section className="mb-10 text-center">
          <h2 className="text-xl mb-4 tracking-wide">Our Story</h2>
          <p className="text-gray-700 leading-relaxed">
            Matalino was founded by Mr.Shaikh Makhdum with a single goal: make
            sharp, trendsetting clothing accessible to every Indian. From our
            roots as a local business, we’ve grown into a brand trusted for
            quality, honesty, and smart style. Every season, we curate
            pieces—jeans, polos, shirts, belts, and much more—that let you stand
            out and feel great, without breaking the bank.
          </p>
        </section>

        {/* Mission and Values */}
        <section className="mb-10">
          <h2 className="text-2xl mb-4 text-center tracking-wide">
            What Drives Us
          </h2>
          <ul className="grid md:grid-cols-3 gap-6 text-center">
            <li>
              <h3 className="text-lg mb-2">Quality First</h3>
              <p className="text-gray-600">
                Handpicked fabrics, strong stitching, and careful detail in
                every piece.
              </p>
            </li>
            <li>
              <h3 className="text-lg mb-2">Smart Prices</h3>
              <p className="text-gray-600">
                Style should be affordable. We keep prices fair, always.
              </p>
            </li>
            <li>
              <h3 className="text-lg mb-2">Customer Care</h3>
              <p className="text-gray-600">
                Fast responses, honest answers, easy exchange &amp; return.
              </p>
            </li>
          </ul>
        </section>

        {/* Team or Philosophy Section */}
        <section className="mb-10 text-center">
          <h2 className="text-2xl mb-4 tracking-wide">Our Promise To You</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Whether shopping in-store or online, expect collections curated for
            genuine value, modern fits, and versatility. We’re always listening:
            your feedback shapes every new drop and every improvement.
          </p>
        </section>
      </main>
    </Layout>
  );
}
