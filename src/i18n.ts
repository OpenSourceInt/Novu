import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './translations/en.json';
import fil from './translations/fil.json';
import chavacano from './translations/chavacano.json';
import yakan from './translations/yakan.json';
import tausug from './translations/tausug.json';
import { loadLanguage } from './utils/languageStorage';

const initI18n = async () => {
  const savedLanguage = await loadLanguage();

  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      fil: { translation: fil },
      chav: { translation: chavacano },
      yak: { translation: yakan },
      tau: { translation: tausug },
    },
    lng: savedLanguage || 'fil',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });
};

initI18n();

export default i18n;
