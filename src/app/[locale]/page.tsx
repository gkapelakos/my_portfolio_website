import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import ContactForm from '@/components/ContactForm';

const EMAIL = 'johnkapelakos5@gmail.com';
const GITHUB = 'https://github.com/gkapelakos';
const accent = (c: string) => ({ '--accent': `var(--${c})` }) as React.CSSProperties;
const Out = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);
const Tags = ({ items }: { items: string[] }) => (
  <ul className="tags">{items.map((i) => <li key={i}>{i}</li>)}</ul>
);

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const skills: [string, string[]][] = [
    [t('Skills.systems'), ['Linux (Fedora, Arch, Ubuntu)', 'Bash', 'Docker', 'Pi-hole']],
    [t('Skills.networking'), ['DNS', t('Skills.cisco')]],
    [t('Skills.languages'), ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'Dart']],
    [t('Skills.web'), ['React', 'Next.js', 'Tailwind CSS', 'Flutter']],
    [t('Skills.tools'), ['Git', 'GitHub', 'Vercel']],
  ];

  return (
    <div className="shell">
      <header className="side">
        <div className="cable" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
        <h1>{t('Hero.name')}</h1>
        <p className="lead">{t('Hero.lead')}</p>
        <p className="goal">{t('Hero.goal')}</p>
        <nav className="nav">
          {['homelab', 'projects', 'skills', 'education', 'contact'].map((id) => (
            <a key={id} href={`#${id}`}>{t(`Nav.${id}`)}</a>
          ))}
          <Link href="/" locale={locale === 'en' ? 'el' : 'en'}>{t('Nav.lang')}</Link>
        </nav>
        <div className="links">
          <Out href={GITHUB}>GitHub</Out>
          <Out href="https://www.linkedin.com/in/gkapelakos/">LinkedIn</Out>
          <a href={`mailto:${EMAIL}`}>Email</a>
        </div>
      </header>

      <main>
        <section id="homelab" style={accent('orange')}>
          <h2>{t('Homelab.title')}</h2>
          <p>{t('Homelab.intro')}</p>
          <div className="topo" role="img" aria-label={t('Homelab.diagramLabel')}>
            <div className="node">{t('Homelab.clients')}</div>
            <div className="wire">{t('Homelab.query')}</div>
            <div className="node host">
              {t('Homelab.host')}
              <div className="node">
                {t('Homelab.docker')}
                <div className="node pihole">Pi-hole<br />network_mode: host</div>
              </div>
            </div>
          </div>
          <h3>{t('Homelab.problemTitle')}</h3>
          <p>{t('Homelab.problem')}</p>
        </section>

        <section id="projects" style={accent('green')}>
          <h2>{t('Projects.title')}</h2>
          <div className="stack">
            <article className="card">
              <h3>PennyPilot</h3>
              <p>{t('Projects.pennypilot.desc')}</p>
              <p className="dim">{t('Projects.pennypilot.note')}</p>
              <div className="shots">
                <img src="/images/app-transactions.png" width={720} height={810} alt={t('Projects.pennypilot.alt1')} />
                <img src="/images/app-subscriptions.png" width={720} height={1050} alt={t('Projects.pennypilot.alt2')} />
              </div>
              <p className="cap">{t('Projects.pennypilot.caption')}</p>
              <Tags items={['Flutter', 'Dart', 'Riverpod', 'ML Kit']} />
              <div className="actions">
                <Out href="https://pennypilot-website.vercel.app/">{t('Projects.site')}</Out>
                <Out href={`${GITHUB}/PennyPilot`}>{t('Projects.code')}</Out>
              </div>
            </article>

            <article className="card">
              <h3>Autopilot Linux Installer</h3>
              <p>{t('Projects.autopilot.desc')}</p>
              <p className="dim">{t('Projects.autopilot.dry')}</p>
              <pre><code>./autopilot.sh --dry-run</code></pre>
              <Tags items={['Bash', 'Linux', 'MIT License']} />
              <div className="actions"><Out href={`${GITHUB}/Autopilot-Linux-Script`}>{t('Projects.code')}</Out></div>
            </article>

            <article className="card">
              <h3>Backplane</h3>
              <p>{t('Projects.backplane.desc')}</p>
              <span className="wide"><img src="/images/backplane.png" width={1000} height={755} alt={t('Projects.backplane.alt')} /></span>
              <Tags items={['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion']} />
              <div className="actions">
                <Out href="https://backplane-website.vercel.app/">{t('Projects.live')}</Out>
                <Out href={`${GITHUB}/backplane-website`}>{t('Projects.code')}</Out>
              </div>
            </article>
          </div>
        </section>

        <section id="skills" style={accent('blue')}>
          <h2>{t('Skills.title')}</h2>
          <dl className="rows">
            {skills.map(([name, items]) => (
              <div key={name}><dt>{name}</dt><dd>{items.join(', ')}</dd></div>
            ))}
          </dl>
        </section>

        <section id="education" style={accent('brown')}>
          <h2>{t('Education.title')}</h2>
          <dl className="rows">
            <div><dt>{t('Education.year')}</dt><dd><strong>{t('Education.degree')}</strong><br />{t('Education.school')}</dd></div>
            <div><dt>{t('Education.certStatus')}</dt><dd>{t('Education.cert')}</dd></div>
            <div><dt>{t('Education.english')}</dt><dd>{t('Education.c2')}</dd></div>
            <div><dt>{t('Education.greek')}</dt><dd>{t('Education.native')}</dd></div>
          </dl>
        </section>

        <section>
          <h2>{t('Freelance.title')}</h2>
          <p>{t('Freelance.text')}</p>
        </section>

        <section id="contact" style={accent('orange')}>
          <h2>{t('Contact.title')}</h2>
          <p>{t('Contact.text')}</p>
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <ContactForm />
        </section>

        <footer>© 2026 {t('Hero.name')} · <Out href={`${GITHUB}/my_portfolio_website`}>{t('Projects.code')}</Out></footer>
      </main>
    </div>
  );
}
