/**
 * Experience and Education sections (Server Components). Both render the same
 * timeline-style list from src/content/experience.ts.
 */
import { Section } from "@/components/ui/Section";
import { experience, education } from "@/content/experience";
import { AwardIcon } from "@/components/ui/Icons";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="exp-list">
        {experience.map((item) => (
          <li key={`${item.role}-${item.org}`} className="exp-item">
            <span className="exp-dot" aria-hidden="true" />
            <div className="exp-head">
              <h3 className="exp-role">{item.role}</h3>
              <p className="exp-period">{item.period}</p>
            </div>
            <p className="exp-org">{item.org}</p>
            <ul className="exp-highlights">
              {item.highlights.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            {item.tags?.length ? (
              <ul className="tags" aria-label={`Skills used at ${item.org}`}>
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education">
      <ol className="timeline">
        {education.map((item) => (
          <li key={`${item.degree}-${item.school}`} className="timeline-item">
            <p className="timeline-period">{item.period}</p>
            <div>
              <h3>{item.degree}</h3>
              <p className="timeline-org">{item.school}</p>
              {item.awards?.length ? (
                <ul className="award-list" aria-label="Awards">
                  {item.awards.map((award) => (
                    <li key={award} className="award-badge">
                      <AwardIcon className="h-5 w-5" />
                      <span>
                        <span className="award-kicker">Award</span>{" "}
                        {award}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
