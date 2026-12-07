/**
 * Permanent redirects from legacy WordPress URLs to the new information
 * architecture. Mirrors the route inventory in docs/AUDIT.md. Next.js normalises trailing
 * slashes, so each source is listed without one.
 */
export const legacyRedirects = [
  { source: "/x-tend-oil-conditioner", destination: "/x-tend/products/x-tend-oil-conditioner", permanent: true },
  { source: "/x-tend-diesel-conditioner", destination: "/x-tend/products/x-tend-diesel-conditioner", permanent: true },
  { source: "/x-tend-petrol-booster", destination: "/x-tend/products/x-tend-petrol-booster", permanent: true },
  { source: "/cars-buses-and-suvs", destination: "/x-tend/applications/cars-buses-and-suvs", permanent: true },
  { source: "/boats-and-marine-vessels", destination: "/x-tend/applications/boats-and-marine-vessels", permanent: true },
  { source: "/motorcycles-and-tricycles", destination: "/x-tend/applications/fleet-logistics", permanent: true },
  { source: "/small-engine-fuel-problems", destination: "/x-tend/applications/haulage-and-heavy-duty-equipment", permanent: true },
  { source: "/generators", destination: "/x-tend/applications/generators", permanent: true },
  { source: "/agriculture-and-farming", destination: "/x-tend/applications/agriculture-and-farming", permanent: true },
  { source: "/fleets", destination: "/x-tend/industries/fleets", permanent: true },
  { source: "/hospitals-health-care-facilities", destination: "/x-tend/industries/hospitals-health-care-facilities", permanent: true },
  { source: "/government-fleets-facilities", destination: "/x-tend/industries/government-fleets-facilities", permanent: true },
  { source: "/telecommunications-and-manufacturing", destination: "/x-tend/industries/telecommunications-and-manufacturing", permanent: true },
  { source: "/hospitality", destination: "/x-tend/industries/hospitality", permanent: true },
  { source: "/fuel-storage", destination: "/x-tend/resources/fuel-storage", permanent: true },
  { source: "/diesel-under-delivery-and-diesel-theft", destination: "/x-tend/services/remote-fuel-monitoring", permanent: true },
  { source: "/carbon-dioxide-produced-per-kilowatt-hour", destination: "/x-tend/resources/carbon-dioxide-produced-per-kilowatt-hour", permanent: true },
  { source: "/carbon-emission-reduction", destination: "/x-tend/resources/carbon-emission-reduction", permanent: true },
  { source: "/lower-energy-tariffs", destination: "/x-tend/resources/lower-energy-tariffs", permanent: true },
  { source: "/expectations-from-using-x-tend", destination: "/x-tend/resources/expectations-from-using-x-tend", permanent: true },
  { source: "/frequently-asked-questions", destination: "/x-tend/faq", permanent: true },
  { source: "/contact-us", destination: "/x-tend/contact", permanent: true },
  // WordPress defaults with no business content
  { source: "/sample-page", destination: "/", permanent: true },
  { source: "/hello-world", destination: "/", permanent: true },
  { source: "/category/:slug*", destination: "/x-tend/resources", permanent: true },
];

/**
 * The site used to be X-Tend alone, served from the root. X-Tend now lives under
 * /x-tend so other businesses can sit beside it. Every pre-move URL redirects to
 * its new home so existing links and search rankings carry over.
 */
const movedSections = ["products", "applications", "services", "industries", "resources", "faq", "about", "contact", "where-to-buy", "tests-and-testimonials", "request-a-quote", "search"];
export const movedRedirects = movedSections.flatMap((s) => [
  { source: `/${s}`, destination: `/x-tend/${s}`, permanent: true },
  { source: `/${s}/:path*`, destination: `/x-tend/${s}/:path*`, permanent: true },
]);
