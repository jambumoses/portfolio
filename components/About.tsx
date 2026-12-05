import { ReduxStateType } from "@/app/redux";

interface Props {
  information: ReduxStateType["constants"]["data"];
}

export default function About({ information }: Props) {
  const [first, second, third] = information.developers_work_section;

  return (
    <section className="about-section">
      <div className="about-row">
        <div className="about-column">
          <h3 data-aos="fade-up">{first.heading}</h3>
          <span data-aos="fade-right" className="about-count">
            03/
          </span>
        </div>

        <div className="about-column">
          <p data-aos="fade-up" style={{ paddingTop: 120, paddingBottom: 130 }}>
            {first.note}
          </p>
          <div>
            <h3 data-aos="fade-up">{second.heading}</h3>
            <p data-aos="fade-up" style={{ paddingTop: 20 }}>
              {second.note}
            </p>
          </div>
        </div>

        <div className="about-column">
          <h3 data-aos="fade-down" className="ui-ux-head">
            {third.heading}
          </h3>
          <p data-aos="fade-up" className="ui-ux-p">
            {third.note}
          </p>
        </div>
      </div>
    </section>
  );
}
