import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return { title: t("title"), description: t("intro") + " " + t("build") };
}

export default async function Layout({
  children,
  params,
}: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "el") notFound();
  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={null}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
