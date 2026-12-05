import { ReduxStateType } from "@/app/redux";

interface Props {
  information: ReduxStateType["constants"]["data"];
}

export default function Education({ information }: Props) {
  return (
    <section id="education" className="cv-section">
      <h2 data-aos="fade-up" className="cv-heading">
        education
      </h2>
      <div className="timeline">
        {information.education.map((edu) => (
          <article key={edu.course} data-aos="fade-up" className="timeline-item">
            <div className="timeline-meta">
              {edu.period && <span className="timeline-period">{edu.period}</span>}
              <span className="timeline-location">{edu.location}</span>
            </div>
            <div className="timeline-body">
              <h3>{edu.course}</h3>
              <h4>{edu.school}</h4>
              <div className="chip-row">
                {edu.areas.map((area) => (
                  <span key={area} className="chip">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="extras-grid">
        <div data-aos="fade-up">
          <h3>languages</h3>
          <ul>
            {information.spoken_languages.map((lang) => (
              <li key={lang}>{lang}</li>
            ))}
          </ul>
        </div>
        <div data-aos="fade-up">
          <h3>personal attributes</h3>
          <ul>
            {information.attributes.map((attr) => (
              <li key={attr}>{attr}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
