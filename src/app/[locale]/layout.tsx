import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { siteUrl } from '@/lib/site';
import '@/app/globals.css';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return {
    title: t('title'),
    description: t('description'),
    metadataBase: new URL(siteUrl),
    alternates: { canonical: locale === 'en' ? '/' : '/el', languages: { en: '/', el: '/el' } },
    openGraph: { title: t('title'), description: t('description'), type: 'website', locale: locale === 'el' ? 'el_GR' : 'en_US' },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = await getMessages({ locale });
  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages} locale={locale}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
