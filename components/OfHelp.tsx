import { ReduxStateType } from "@/app/redux";

interface Props {
  information: ReduxStateType["constants"]["data"];
}

export default function OfHelp({ information }: Props) {
  return (
    <section className="help-section">
      <div className="help-you-with">
        <h2 data-aos="fade-left">i can help you with .</h2>
      </div>
      <div className="help-note-container">
        {information.helpwith.map((item) => (
          <div key={item.count} data-aos="fade-up" className="help-note">
            <span>{item.count}</span>
            <h3>{item.heading}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
