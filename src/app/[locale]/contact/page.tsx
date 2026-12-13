import { redirect } from "next/navigation";

export default async function Contact({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  redirect((await params).locale === "el" ? "/el#contact" : "/#contact");
}
