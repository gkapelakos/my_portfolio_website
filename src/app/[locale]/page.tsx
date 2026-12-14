import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Asterisk,
  Globe,
  Star,
} from "lucide-react";

const github = "https://github.com/gkapelakos";
const email = "johnkapelakos5@gmail.com";

export default async function Home() {
  const t = await getTranslations();
  const greek = (await getLocale()) === "el";
  const [first, last] = t("name").split(" ");
  function links(repo: string, site?: string, siteLabel = t("site")) {
    return (
      <div className="links">
        <a href={github + "/" + repo}>
          {t("source")} <ArrowUpRight />
        </a>
        {site && (
          <a href={site}>
            {siteLabel} <ArrowUpRight />
          </a>
        )}
      </div>
    );
  }
  return (
    <>
      <header id="top">
        <a className="logo" href="#top" aria-label={t("name")}>
          <Asterisk />
          gk
        </a>
        <nav>
          <a href="#projects">{t("work")}</a>
          <a href="#contact">{t("contact")}</a>
          <Link
            href="/"
            locale={greek ? "en" : "el"}
            lang={greek ? "en" : "el"}
          >
            <Globe />
            {greek ? "EN" : "EL"}
          </Link>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div>
            <div className="status">{t("available")}</div>
            <h1>
              {first}
              <br />
              {last}
              <span>.</span>
            </h1>
            <p>
              {t("intro")} {t("build")}
            </p>
            <p>{t("homelab")}</p>
            <div className="links">
              <a className="button" href="#projects">
                {t("view")} <ArrowDown />
              </a>
              <a href={github}>
                GitHub <ArrowUpRight />
              </a>
            </div>
          </div>
          <Image
            className="computer"
            src="/computer.svg"
            alt=""
            width={400}
            height={320}
            priority
          />
        </section>
        <section id="projects">
          <h2>
            <Asterisk />
            {t("selected")}
          </h2>
          <article className="feature pitchy">
            <div>
              <h3>Pitchy</h3>
              <p>{t("pitchy")}</p>
              <div className="stack">Kotlin · Jetpack Compose · Rust</div>
              {links("Pitchy", github + "/Pitchy/releases", t("downloadPitchy"))}
            </div>
            <table className="tunings">
              <caption>{t("pitchyPresets")}</caption>
              <tbody>
                <tr>
                  <th scope="row">{t("threeCourse")}</th>
                  <td>D3 · A3 · D4</td>
                </tr>
                <tr>
                  <th scope="row">{t("fourCourse")}</th>
                  <td>C3 · F3 · A3 · D4</td>
                </tr>
              </tbody>
            </table>
          </article>
          <article className="feature">
            <div className="phones">
              {["overview", "scan"].map((screen) => (
                <Image
                  key={screen}
                  src={"/images/screenshot-" + screen + ".png"}
                  width={1200}
                  height={2670}
                  sizes="(max-width: 720px) 42vw, 260px"
                  alt=""
                />
              ))}
            </div>
            <div>
              <small>
                <Star />
                {t("favorite")}
              </small>
              <h3>PennyPilot</h3>
              <p>{t("why")}</p>
              <p>{t("how")}</p>
              <div className="stack">Flutter · Dart · Isar · ML Kit</div>
              {links("PennyPilot", "https://pennypilot-website.vercel.app/")}
            </div>
          </article>
          <div className="pair">
            <article>
              <h3>Autopilot</h3>
              <p>{t("linux")}</p>
              <div className="stack">Bash · Linux</div>
              {links("Autopilot-Linux-Script")}
            </article>
            <article>
              <h3>Backplane</h3>
              <p>{t("web")}</p>
              <div className="stack">Next.js · TypeScript · Tailwind CSS</div>
              {links(
                "backplane-website",
                "https://backplane-website.vercel.app/",
              )}
            </article>
          </div>
        </section>
        <section id="contact">
          <h2>{t("invite")}</h2>
          <p>{t("email")}</p>
          <a className="button" href={"mailto:" + email}>
            {email} <ArrowUpRight />
          </a>
        </section>
      </main>
      <footer>
        <a href={github}>
          GitHub <ArrowUpRight />
        </a>
        <a href="https://www.linkedin.com/in/gkapelakos/">
          LinkedIn <ArrowUpRight />
        </a>
        <a href="#top">
          {t("top")} <ArrowUp />
        </a>
      </footer>
    </>
  );
}
