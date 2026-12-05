"use client";

import Aos from "aos";
import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Typewriter } from "react-simple-typewriter";
import { ReduxStateType } from "../redux";
import { asset } from "@/lib/utils";

export default function ContactPage() {
  const information = useSelector(
    (state: ReduxStateType) => state.constants.data,
  );

  useEffect(() => {
    Aos.init({ duration: 2000 });
  }, []);

  return (
    <main>
      <h1 className="sr-only">
        Contact {information.myname}, {information.title}
      </h1>
      <section className="work-banner">
        <div className="banner-about-inshort">
          <p data-aos="fade-up" className="banner-short-note">
            <Typewriter
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={80}
              deleteSpeed={0}
              delaySpeed={3000}
              words={[...information.typewriter.words]}
            />
            {/* <span className='myname'>jambu moses</span> <br /> */}
          </p>

          <div data-aos="fade-up" className="arrow-dev-short">
            <span className="arrow">
              <ArrowDown />
            </span>
            <span className="arrow-info">
              available for full-time <br />
              roles, contracts and <br />
              freelance projects <br />
            </span>
          </div>
        </div>

        <div className="dev-profile">
          <div
            data-aos="fade-up"
            role="img"
            aria-label={`Photo of ${information.myname}`}
            style={{
              backgroundImage: `url(${asset(information.imgs.contactPage[0])})`,
              backgroundPosition: "72% center",
            }}
            className="profile-thumbnail"
          ></div>
          {/*                     <p data-aos="fade-up">
                        within more than 4 years of experience,
                        i have been mastering the skills of fundamental of ...ux
                        analysis, ui design, interface animation, and
                        webflow development.
                    </p> */}
        </div>
      </section>

      <section className="work-info-section">
        <div className="work-info-head">
          <p data-aos="fade-up">
            {information.about_myself.paragraph3}
          </p>
          <p data-aos="fade-up">
            {/* when i'm not building or exploring new web experience, i'm probably playing games or watching football. */}
          </p>
        </div>
        <div className="work-info-2">
          <div data-aos="fade-up" className="work-info-2-left">
            <p>let&apos;s build something secure and scalable.</p>
          </div>
          <div className="work-info-2-right">
            <p data-aos="fade-up">
              {information.about_myself.paragraph1}
            </p>
            <ul data-aos="fade-up" className="contact-list">
              <li>
                email:{" "}
                <a href={"mailto:" + information.email}>{information.email}</a>
              </li>
              <li>
                phone:{" "}
                {information.contacts.map((phone, i) => (
                  <span key={phone}>
                    {i > 0 && " | "}
                    <a href={"tel:" + phone.replace(/\s/g, "")}>{phone}</a>
                  </span>
                ))}
              </li>
              <li>
                location: {information.location.area},{" "}
                {information.location.city}, {information.location.country}
              </li>
              <li>
                linkedin:{" "}
                <a href={information.account_links.linkIn.link} target="_blank" rel="noreferrer">
                  linkedin.com/in/jambumoses
                </a>
              </li>
              <li>
                github:{" "}
                <a href={information.account_links.github.link} target="_blank" rel="noreferrer">
                  github.com/jambumoses
                </a>
              </li>
            </ul>

            <div data-aos="fade-left" className="work-info-2-more-btn">
              <a href={"mailto:" + information.email} className="more-link">
                send me an email
              </a>
              <Link href="/" className="more-link">
                more about me and services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
