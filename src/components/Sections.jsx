import Icon from "./Icon.jsx";
import SignupForm from "./SignupForm.jsx";
import { customers, features, steps, values } from "../data.js";

// Reused section heading: small eyebrow, title, and a highlighted last word.
function Heading({ eyebrow, title, highlight, as: Tag = "h2" }) {
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <Tag>
        {title} <span className="hl">{highlight}</span>
      </Tag>
    </>
  );
}

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="wrap two-col">
        <div>
          <h1>
            Beautiful React Templates <span className="hl">for you.</span>
          </h1>
          <p className="lead">
            Our templates are easy to set up, understand and customize. Fully modular components
            with a variety of pages and components.
          </p>
          <SignupForm />
          <div className="customers">
            <p>Our Trusted Customers</p>
            <div className="customer-logos">
              {customers.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </div>
        <svg className="art" viewBox="0 0 600 480" role="img" aria-label="Woman working at a desk">
          <use href="#heroArt" />
        </svg>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section id="features">
      <div className="wrap center">
        <Heading eyebrow="Features" title="We Have Amazing" highlight="Service." />
        <p className="lead">
          Every Treact template ships with ready-to-use components, so you spend less time on setup
          and more time building your product.
        </p>
        <div className="features-grid" style={{ textAlign: "left" }}>
          {features.map((feature) => (
            <div className="feature" key={feature.title}>
              <div className="icon-ring">
                <Icon name={feature.icon} />
              </div>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Quality() {
  return (
    <section className="quality" id="quality">
      <div className="wrap two-col">
        <div>
          <Heading eyebrow="Quality Work" title="Designed & Developed by" highlight="Professionals." />
          <p className="lead">
            Each template is planned by experienced designers and built by front-end developers, then
            tested on phones, tablets and desktops before it reaches the marketplace.
          </p>
          <a href="#steps" className="btn">Learn More</a>
        </div>
        <div className="shot-wrap art-col">
          <div className="shot">
            <svg className="art" viewBox="0 0 800 460" role="img" aria-label="Screenshot of the Treact homepage">
              <use href="#miniSite" />
            </svg>
          </div>
          <div className="dots" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section id="steps">
      <div className="wrap two-col">
        <div className="art-col">
          <div className="laptop">
            <div className="laptop-screen">
              <svg viewBox="0 0 800 460" role="img" aria-label="Treact homepage on a laptop">
                <use href="#miniSite" />
              </svg>
            </div>
            <div className="laptop-base" />
          </div>
        </div>
        <div>
          <Heading eyebrow="Steps" title="Easy to" highlight="Get Started." />
          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-num">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Values() {
  return (
    <section className="values" id="values">
      <div className="wrap two-col">
        <div>
          <Heading eyebrow="Values" title="We Always Abide by Our" highlight="Principles." />
          <p className="lead">
            We built Treact to make great design affordable for everyone, from solo founders to
            growing teams. These principles guide every template we release.
          </p>
          <div className="values-grid">
            {values.map((value) => (
              <div className="value" key={value.title}>
                <h3>
                  <span className={`value-icon ${value.color}`}>
                    <Icon name={value.icon} size={22} />
                  </span>
                  {value.title}
                </h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
          <a href="#pricing" className="btn">Learn More</a>
        </div>
        <svg className="art art-col" viewBox="0 0 600 520" role="img" aria-label="Designer sketching wireframes beside a tablet">
          <use href="#valuesArt" />
        </svg>
      </div>
    </section>
  );
}
