import { getDictionary } from "@/data/dictionaries";
import { Locale } from "@/i18n-config";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main>
      <Hero dict={dict} />
      <About dict={dict} />
      <Menu dict={dict} />
      <Gallery dict={dict} />
      <Reviews dict={dict} />
      <Contact dict={dict} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            "name": "Cafe & Restaurant Traditionnel",
            "image": [
              "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=1920&auto=format&fit=crop"
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "06, Rue Sidi Mimoune, Place Yousef Ben Tchfine",
              "addressLocality": "Marrakech",
              "postalCode": "40000",
              "addressCountry": "MA"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 31.6258,
              "longitude": -7.9922
            },
            "url": "https://cafe-restaurant-traditionnel.com",
            "telephone": "+212670882980",
            "servesCuisine": "Moroccan",
            "priceRange": "50-100 MAD",
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "11:30",
                "closes": "23:00"
              }
            ],
            "menu": "https://cafe-restaurant-traditionnel.com/menu",
            "acceptsReservations": "True"
          })
        }}
      />
    </main>
  );
}
