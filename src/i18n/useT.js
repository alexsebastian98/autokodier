import useAppStore from '../store/useAppStore';
import { translations } from './translations';

export function useT() {
  const language = useAppStore((state) => state.language);
  const dict = translations[language] ?? translations.en;

  return (key, params) => {
    let str = dict[key] ?? translations.en[key] ?? key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        str = str.replace(`{{${k}}}`, String(v));
      });
    }
    return str;
  };
}
