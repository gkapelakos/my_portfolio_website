import Gallery from "./gallery";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, ArrowUp } from "lucide-react";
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
          <Image src="/mark.svg" alt="" width={58} height={34} />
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
        <Gallery
          label={t("selected")}
          names={projects.map(([name]) => name)}
          intro={
            <>
              <h1>{t("name")}</h1>
              <p>{t("build")}</p>
            </>
          }
        >
          {projects.map(([name, copy, tools, repo, url], i) => (
            <article key={repo}>
              {i === 0 && (
                <a
                  className="stage phones"
                  href={url}
                  aria-label={name + " – " + t("site")}
                >
                  {["overview", "scan"].map((view) => (
                    <Image
                      key={view}
                      src={"/images/screenshot-" + view + ".png"}
                      alt=""
                      width={1200}
                      height={2670}
                      sizes="(max-width:780px) 34vw, 22vw"
                      priority
                    />
                  ))}
                </a>
              )}
              {i === 1 && (
                <a className="stage web" href={url}>
                  <Image
                    src="/images/work-1.webp"
                    alt={name + " – " + t("site")}
                    width={1360}
                    height={920}
                    sizes="(max-width:780px) 86vw, 50vw"
                  />
                </a>
              )}
              {i === 2 && (
                <div className="stage audio">
                  <Tones label={t("tone")} />
                </div>
              )}
              {i === 3 && (
                <div className="stage linux" aria-hidden="true">
                  <div>
                    #!<span>/bin/bash</span>
                  </div>
                </div>
              )}
              <div className="caption">
                <div>
                  <h3>{name}</h3>
                  <small>{tools}</small>
                </div>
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
              </div>
              <p>{t(copy)}</p>
            </article>
          ))}
        </Gallery>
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
