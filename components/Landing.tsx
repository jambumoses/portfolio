import { ReduxStateType } from "@/app/redux";
import { asset } from "@/lib/utils";
import { ArrowDown } from "lucide-react";

interface Props {
  information: ReduxStateType["constants"]["data"];
}

export default function Landing({ information }: Props) {
  return (
    <section className="dev-section">
      <div className="colmm">
        <h1 data-aos="fade-right">
          <span className="dev-name">{information.myname}</span>
          senior <br />
          software <br />
          engineer <br />
        </h1>
        <p data-aos="fade-right" className="dev-tagline">
          {information.tagline}
        </p>
        <div className="arrow-dev-short">
          <a href="#experience" className="arrow arrow-dev-short-work" aria-label="Scroll to experience">
            <ArrowDown />
          </a>
        </div>
        <div
          data-aos="fade-right"
          className="dev-thumbnail"
          role="img"
          aria-label={`Photo of ${information.myname}`}
          style={{
            backgroundImage: `url(${asset(information.imgs.myImages[1])})`,
            backgroundPosition: "center 40%",
          }}
        ></div>
      </div>

      <div data-aos="fade-left" className="colmn dev-num01">
        01/
      </div>
    </section>
  );
}
