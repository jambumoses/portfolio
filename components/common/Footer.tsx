"use client";

import { ReduxStateType } from "@/app/redux";
import { useSelector } from "react-redux";

function Footer() {
  const information = useSelector(
    (state: ReduxStateType) => state.constants.data,
  );

  const socials = Object.values(information.account_links);
  const year = new Date().getFullYear();

  const socialLinks = socials.map((social, i) => (
    <a key={social.name} href={social.link} target="_blank" rel="noreferrer">
      {social.name}
      {i < socials.length - 1 ? "," : ""}
    </a>
  ));

  return (
    <>
      <section className="getin-touch-section">
        <h2 data-aos="fade-left">
          get <span>in touch</span>
        </h2>
        <ul>
          <li>
            <a href={"mailto:" + information.email}>{information.email}</a>
          </li>
          {information.contacts.map((phone) => (
            <li key={phone}>
              <a href={"tel:" + phone.replace(/\s/g, "")}>{phone}</a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="footer">
        <div className="footer-developer">
          {information.myname}
          <br />
          <span>
            {information.title.toLowerCase()} | © {year}
          </span>
        </div>

        <div className="footer-socials">{socialLinks}</div>

        <div className="footer-ux-ui">
          {information.location.area}, {information.location.city}
          <br />
          <span>{information.location.country}</span>
        </div>
      </footer>

      <section className="mobile-footer">
        <div className="mobile-footer-socials">{socialLinks}</div>

        <div className="mobile-footr-devloper">
          <div>{information.myname}</div>
          <div>
            <span>
              {information.title.toLowerCase()} | © {year}
            </span>
            <div>
              {information.location.city}, <span>{information.location.country}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Footer;
