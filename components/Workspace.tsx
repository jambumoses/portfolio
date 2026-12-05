import { ReduxStateType } from "@/app/redux";
import { asset } from "@/lib/utils";

interface Props {
  information: ReduxStateType["constants"]["data"];
}

export default function Workspace({ information }: Props) {
  return (
    <section className="workspace-section">
      <div className="workspace-details">
        <div className="workspace-head">
          <h3 data-aos="fade-up">my -workspace</h3>
          <p data-aos="fade-up">
            my workplace is a very special place for me. i focus best when
            everything is set up right: vs code, a terminal into my linux
            servers, docker running locally and figma open for design.
          </p>
        </div>

        <div className="workspace-pointed-in-details">
          <p data-aos="fade-up">
            a big monitor for code, a laptop on the side for docs and music. i
            love working with music: it keeps me in focus through long
            debugging and deployment sessions.
          </p>
        </div>
      </div>

      <div data-aos="fade-up" className="workspace-image">
        <div
          data-aos="fade-up"
          className="workspace-thumbnail"
          role="img"
          aria-label="My desk: a monitor full of code and a laptop playing music"
          style={{
            backgroundImage: `url(${asset(information.imgs.workSpace[0])})`,
          }}
        ></div>
      </div>
    </section>
  );
}
