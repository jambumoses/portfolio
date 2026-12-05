import { ReduxStateType } from "@/app/redux";

interface Props {
  information: ReduxStateType["constants"]["data"];
}

export default function Experience({ information }: Props) {
  const stats = [
    information.years_of_development,
    information.completed_projects,
    information.companies,
  ];

  return (
    <>
      <section className="expreince-section">
        <div data-aos="fade-right" className="expreince-learnmore">
          <a href="#experience">career so far</a>
        </div>

        <div data-aos="fade-left">
          {stats.map((stat) => (
            <span key={stat.string} className="expreince-item">
              {stat.string}
              <span className="expreince-gap"></span>
              <span className="expreince-years">
                {"years" in stat ? stat.years : stat.count}
              </span>
            </span>
          ))}
        </div>
      </section>

      <section id="experience" className="cv-section">
        <h1 data-aos="fade-up" className="cv-heading">
          experience
        </h1>
        <div className="timeline">
          {information.experience.map((job) => (
            <article key={job.company} data-aos="fade-up" className="timeline-item">
              <div className="timeline-meta">
                <span className="timeline-period">{job.period}</span>
                <span className="timeline-location">{job.location}</span>
              </div>
              <div className="timeline-body">
                <h3>{job.role}</h3>
                <h4>{job.company}</h4>
                <ul>
                  {job.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="chip-row">
                  {job.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
