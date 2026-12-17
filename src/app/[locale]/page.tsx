import Knot from "./knot";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, ArrowDown, ArrowUp } from "lucide-react";
import Tones from "./tones";

function serviceLink(href: string) {
  return function renderLink(name: React.ReactNode) {
    return <a href={href}>{name}</a>;
  };
}

const services = {
  proxmox: serviceLink(
    "https://www.proxmox.com/en/products/proxmox-virtual-environment/overview",
  ),
  jellyfin: serviceLink("https://jellyfin.org/"),
  immich: serviceLink("https://immich.app/"),
  nextcloud: serviceLink("https://nextcloud.com/"),
  adguard: serviceLink("https://adguard.com/en/adguard-home/overview.html"),
  qbittorrent: serviceLink("https://www.qbittorrent.org/"),
  bitwarden: serviceLink("https://bitwarden.com/"),
  tailscale: serviceLink("https://tailscale.com/"),
  opnsense: serviceLink("https://opnsense.org/"),
};

const git = "https://github.com/gkapelakos",
  email = "johnkapelakos5@gmail.com";
export default async function Home() {
  const t = await getTranslations(),
    el = (await getLocale()) === "el";
  const projects = [
    [
      "PennyPilot",
      "why",
      "Flutter / Dart / ML Kit",
      "PennyPilot",
      "https://pennypilot-website.vercel.app/",
    ],
    [
      "Backplane",
      "web",
      "Next.js / TypeScript",
      "backplane-website",
      "https://backplane-website.vercel.app/",
    ],
    [
      "Pitchy",
      "pitchy",
      "Kotlin / Jetpack Compose / Rust",
      "Pitchy",
      git + "/Pitchy/releases",
    ],
    ["Autopilot", "linux", "Bash / Linux", "Autopilot-Linux-Script"],
  ];
  return (
    <>
      <header id="top">
        <a className="logo" href="#top" aria-label={t("name")}>
          gk<em>.</em>
        </a>
        <nav>
          <a href="#projects">{t("work")}</a>
          <a href="#about">{t("about")}</a>
          <a href="#lab">Homelab</a>
          <a href="#contact">{t("contact")}</a>
          <Link href="/" locale={el ? "en" : "el"} lang={el ? "en" : "el"}>
            {el ? "EN" : "EL"}
          </Link>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div>
            <small>
              <b />
              {t("available")}
            </small>
            <h1>
              <span>{t("name").split(" ")[0]}</span>

              <span>
                {t("name").split(" ")[1]}
                <em>.</em>
              </span>
            </h1>
            <p>{t("build")}</p>
            <div className="links">
              <a className="cta" href="#contact">
                {t("contactMe")}
                <ArrowUpRight />
              </a>
              <a href="#projects">
                {t("view")}
                <ArrowDown />
              </a>
            </div>
          </div>
          <Knot el={el} />
        </section>
        <section id="projects">
          <h2>
            {t("selected")}
            <sup>04</sup>
          </h2>
          <div className="grid">
            {projects.map(([name, copy, tools, repo, url], i) => (
              <article key={repo}>
                {i < 2 && (
                  <a href={url} className="shot">
                    <Image
                      src={"/images/work-" + i + ".webp"}
                      alt={name + " – " + t("site")}
                      width={1360}
                      height={920}
                      sizes="(max-width:760px) 94vw, 560px"
                    />
                  </a>
                )}
                {i === 3 && (
                  <pre aria-hidden="true">
                    <span>$</span> ./autopilot.sh{"\n\n"}
                    <span>✓</span> Linux{"\n"}
                    <span>›</span> {el ? "Επιλογή προφίλ" : "Choose a preset"}{" "}
                    <b />
                  </pre>
                )}
                <h3>{name}</h3>
                <small>{tools}</small>
                <p>{t(copy)}</p>
                {i === 2 && <Tones label={t("tone")} />}
                <div className="links">
                  {url && (
                    <a href={url}>
                      {i === 2 ? t("downloadPitchy") : t("site")}
                      <ArrowUpRight />
                    </a>
                  )}
                  <a href={git + "/" + repo}>
                    {t("source")}
                    <ArrowUpRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="grid">
          <h2>{t("about")}</h2>
          <p>
            {t("intro")} {t("background")}
          </p>
        </section>
        <section id="lab" className="grid">
          <div>
            <h2>Homelab</h2>
            <p>{t.rich("homelab", services)}</p>
            <Image
              src="/cluster.svg"
              alt={t("diagram")}
              width={520}
              height={422}
            />
          </div>
          <div>
            <h3>Proxmox HA</h3>
            <p>{t("nodes")}</p>
            <h3>NAS</h3>
            <p>{t("nas")}</p>
            <h3>{t("services")}</h3>
            <p>{t.rich("media", services)}</p>
            <p>{t.rich("tools", services)}</p>
            <h3>Router</h3>
            <p>{t.rich("router", services)}</p>
            <h3>Tailscale</h3>
            <p>{t.rich("remote", services)}</p>
          </div>
        </section>
        <section id="contact">
          <h2>{t("invite")}</h2>
          <p>{t("email")}</p>
          <a href={"mailto:" + email}>
            {email}
            <ArrowUpRight />
          </a>
        </section>
      </main>
      <footer>
        <a href={git}>
          GitHub <ArrowUpRight />
        </a>
        <a href="https://www.linkedin.com/in/gkapelakos/">
          LinkedIn <ArrowUpRight />
        </a>
        <a href="#top">
          {t("top")}
          <ArrowUp />
        </a>
      </footer>
    </>
  );
}
