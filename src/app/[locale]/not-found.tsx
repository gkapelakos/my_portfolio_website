import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('NotFound');
  return (
    <main style={{ padding: '6rem 20px', textAlign: 'center' }}>
      <h2>{t('title')}</h2>
      <p>{t('desc')}</p>
      <p><Link href="/">{t('cta')}</Link></p>
    </main>
  );
}
