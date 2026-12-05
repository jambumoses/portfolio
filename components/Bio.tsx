import { ReduxStateType } from "@/app/redux";
import { asset } from "@/lib/utils";

interface Props {
  information: ReduxStateType["constants"]["data"];
}

export default function Bio({ information }: Props) {
  return (
    <section id="about" className="develop-section">
      <h2 data-aos="fade-up">
        based in <br />
        {information.location.country}
      </h2>

      <div className="developer-container">
        <div data-aos="fade-up" className="note1">
          secure, scalable <br />
          and high-performance software
          <br />
          <div className="developer-count">02/</div>
        </div>

        <div className="note2">
          <p data-aos="fade-left" className="next-p">
            {information.about_myself.paragraph1}
          </p>
          <p data-aos="fade-left" className="next-p">
            {information.about_myself.paragraph2}
          </p>
          <p data-aos="fade-left" className="next-p">
            {information.about_myself.paragraph3}
          </p>

          <div
            data-aos="fade-up"
            className="developer-thumbnail"
            role="img"
            aria-label={`Portrait of ${information.myname}`}
            style={{ backgroundImage: `url(${asset(information.imgs.myImages[0])})` }}
          ></div>
        </div>
      </div>
    </section>
  );
}
