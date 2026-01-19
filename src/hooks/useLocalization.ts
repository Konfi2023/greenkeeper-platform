import { useTranslations } from 'next-intl';
import { useRouter } from 'next/router';

export const useLocalization = () => {
  // Wir nutzen den Namespace "Navigation" als Fallback oder einen generellen, 
  // idealerweise laden wir hier alles oder nutzen Keys ohne Namespace.
  // Da next-intl Namespaces bevorzugt, tricksen wir hier etwas für die Migration.
  const tOriginal = useTranslations(); 
  const { locale, push, pathname, query, asPath } = useRouter();

  // Dein alter Code erwartet eine 't' Funktion, die Keys nimmt.
  // next-intl 't' ist ähnlich.
  const t = (key: string) => {
    // Falls du im alten Code Keys wie "Navigation.companies" hast, funktioniert es direkt.
    // Falls du Keys ohne Prefix hast, müssen wir sie evtl. im JSON suchen.
    // Für den Moment leiten wir es 1:1 weiter.
    return tOriginal(key);
  };

  const switchLanguage = (newLocale: string) => {
    push({ pathname, query }, asPath, { locale: newLocale });
  };

  return {
    t,
    switchLanguage,
    language: locale,
    languageCode: locale === 'de' ? 'de-AT' : 'en-US', // Deine alte Logik beibehalten
    direction: 'ltr'
  };
};