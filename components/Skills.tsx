import { ReduxStateType } from "@/app/redux";

interface Props {
  information: ReduxStateType["constants"]["data"];
}

export default function Skills({ information }: Props) {
  return (
    <section id="skills" className="cv-section cv-section-dark">
      <h2 data-aos="fade-up" className="cv-heading">
        technical skills
      </h2>
      <div className="skills-grid">
        {information.skills.map((group) => (
          <div key={group.group} data-aos="fade-up" className="skills-group">
            <h3>{group.group}</h3>
            <div className="chip-row">
              {group.items.map((item) => (
                <span key={item} className="chip chip-dark">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
