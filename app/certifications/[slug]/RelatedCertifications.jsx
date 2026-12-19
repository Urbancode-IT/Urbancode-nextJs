import Link from "next/link";
import { certifications } from "@/app/data/certificationData";
import "./RelatedCertifications.css";

// Duplicate of aws-solutions-architect-associate; not linked so ranking
// signals stay on the main AWS Solutions Architect Associate page.
const EXCLUDED_SLUGS = new Set(["aws-solution-architect"]);

const BRAND_GROUPS = [
  { brand: "AWS", label: "AWS certifications" },
  { brand: "Microsoft", label: "Microsoft Azure certifications" },
  { brand: "CCNA", label: "Cisco networking certifications" },
  { brand: "CNCF", label: "Kubernetes and cloud native certifications" },
];

/**
 * Server-rendered list of the other certification programs, so every
 * certification page is reachable through normal internal links.
 */
export default function RelatedCertifications({ currentSlug }) {
  // Link by the data key: it is the page slug (some entries have numeric ids).
  const all = Object.entries(certifications)
    .filter(([slug]) => !EXCLUDED_SLUGS.has(slug) && slug !== currentSlug)
    .map(([slug, cert]) => ({ ...cert, slug }));
  const current = certifications[currentSlug];

  // Show the current brand's group first.
  const groups = [...BRAND_GROUPS]
    .sort(
      (a, b) =>
        Number(b.brand === current?.brand) - Number(a.brand === current?.brand)
    )
    .map((group) => ({
      ...group,
      items: all.filter((cert) => cert.brand === group.brand),
    }))
    .filter((group) => group.items.length > 0);

  if (groups.length === 0) return null;

  return (
    <section
      className="related-certs"
      aria-labelledby="related-certs-title"
    >
      <div className="related-certs-inner">
        <h2 id="related-certs-title" className="related-certs-title">
          Other certification programs
        </h2>
        <div className="related-certs-groups">
          {groups.map((group) => (
            <div key={group.brand} className="related-certs-group">
              <h3 className="related-certs-group-title">{group.label}</h3>
              <ul className="related-certs-list">
                {group.items.map((cert) => (
                  <li key={cert.slug}>
                    <Link href={`/certifications/${cert.slug}`}>
                      {cert.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
