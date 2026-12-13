import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations();
  return (
    <main>
      <h1>404</h1>
      <Link href="/">{t("name")} →</Link>
    </main>
  );
}
