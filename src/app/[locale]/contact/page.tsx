import { redirect } from 'next/navigation';

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect(locale === 'el' ? '/el#contact' : '/#contact');
}
