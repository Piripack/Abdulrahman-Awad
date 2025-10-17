(() => {
  const languages = ['en', 'es', 'fr', 'pl', 'pt', 'ur', 'ro'];
  const languageLabels = {
    en: 'English',
    es: 'Español',
    fr: 'Français',
    pl: 'Polski',
    pt: 'Português',
    ur: 'اردو',
    ro: 'Română',
  };

  const translations = {
    en: {
      nav: { home: 'Portfolio', demos: 'Demos', contact: 'Contact', back: 'Back to portfolio' },
      controls: { theme: 'Theme', palette: 'Palette', language: 'Language' },
      buttons: {
        viewLive: 'View live',
        learnMore: 'Learn more',
        contact: 'Contact us',
        bookCall: 'Book a call',
        orderNow: 'Order now',
        reserve: 'Reserve table',
        getStarted: 'Get started',
        back: 'Back to portfolio',
      },
      footer: {
        email: 'Email',
        phone: 'Phone',
        whatsapp: 'WhatsApp',
      },
      cards: {
        launch: 'Launch demo',
        explore: 'Explore services',
      },
      hero: {
        tagline: 'Curated digital experiences for modern brands.'
      },
    },
    es: {
      nav: { home: 'Portafolio', demos: 'Demos', contact: 'Contacto', back: 'Volver al portafolio' },
      controls: { theme: 'Tema', palette: 'Paleta', language: 'Idioma' },
      buttons: {
        viewLive: 'Ver en vivo',
        learnMore: 'Saber más',
        contact: 'Contáctanos',
        bookCall: 'Agenda una llamada',
        orderNow: 'Ordenar ahora',
        reserve: 'Reservar mesa',
        getStarted: 'Comenzar',
        back: 'Volver al portafolio',
      },
      footer: { email: 'Correo', phone: 'Teléfono', whatsapp: 'WhatsApp' },
      cards: { launch: 'Lanzar demo', explore: 'Explorar servicios' },
      hero: { tagline: 'Experiencias digitales curadas para marcas modernas.' },
    },
    fr: {
      nav: { home: 'Portfolio', demos: 'Démos', contact: 'Contact', back: 'Retour au portfolio' },
      controls: { theme: 'Thème', palette: 'Palette', language: 'Langue' },
      buttons: {
        viewLive: 'Voir en direct',
        learnMore: 'En savoir plus',
        contact: 'Nous contacter',
        bookCall: 'Planifier un appel',
        orderNow: 'Commander',
        reserve: 'Réserver une table',
        getStarted: 'Commencer',
        back: 'Retour au portfolio',
      },
      footer: { email: 'E-mail', phone: 'Téléphone', whatsapp: 'WhatsApp' },
      cards: { launch: 'Ouvrir la démo', explore: 'Explorer les services' },
      hero: { tagline: 'Expériences numériques pour les marques modernes.' },
    },
    pl: {
      nav: { home: 'Portfolio', demos: 'Prezentacje', contact: 'Kontakt', back: 'Powrót do portfolio' },
      controls: { theme: 'Motyw', palette: 'Paleta', language: 'Język' },
      buttons: {
        viewLive: 'Zobacz online',
        learnMore: 'Dowiedz się więcej',
        contact: 'Skontaktuj się',
        bookCall: 'Umów rozmowę',
        orderNow: 'Zamów teraz',
        reserve: 'Zarezerwuj stolik',
        getStarted: 'Zacznij',
        back: 'Powrót do portfolio',
      },
      footer: { email: 'E-mail', phone: 'Telefon', whatsapp: 'WhatsApp' },
      cards: { launch: 'Uruchom demo', explore: 'Poznaj ofertę' },
      hero: { tagline: 'Wyselekcjonowane doświadczenia cyfrowe dla nowoczesnych marek.' },
    },
    pt: {
      nav: { home: 'Portfólio', demos: 'Demos', contact: 'Contato', back: 'Voltar ao portfólio' },
      controls: { theme: 'Tema', palette: 'Paleta', language: 'Idioma' },
      buttons: {
        viewLive: 'Ver ao vivo',
        learnMore: 'Saiba mais',
        contact: 'Fale conosco',
        bookCall: 'Agendar chamada',
        orderNow: 'Peça agora',
        reserve: 'Reservar mesa',
        getStarted: 'Começar',
        back: 'Voltar ao portfólio',
      },
      footer: { email: 'E-mail', phone: 'Telefone', whatsapp: 'WhatsApp' },
      cards: { launch: 'Abrir demo', explore: 'Explorar serviços' },
      hero: { tagline: 'Experiências digitais para marcas modernas.' },
    },
    ur: {
      nav: { home: 'پورٹ فولیو', demos: 'ڈیموز', contact: 'رابطہ', back: 'پورٹ فولیو پر واپسی' },
      controls: { theme: 'تھیم', palette: 'پیلیٹ', language: 'زبان' },
      buttons: {
        viewLive: 'براہِ راست دیکھیں',
        learnMore: 'مزید جانیں',
        contact: 'ہم سے رابطہ کریں',
        bookCall: 'کال بُک کریں',
        orderNow: 'ابھی آرڈر کریں',
        reserve: 'میز ریزرو کریں',
        getStarted: 'شروع کریں',
        back: 'پورٹ فولیو پر واپسی',
      },
      footer: { email: 'ای میل', phone: 'فون', whatsapp: 'واٹس ایپ' },
      cards: { launch: 'ڈیمو کھولیں', explore: 'خدمات دیکھیں' },
      hero: { tagline: 'عصرِ حاضر کی برانڈز کیلئے ڈیجیٹل تجربات۔' },
    },
    ro: {
      nav: { home: 'Portofoliu', demos: 'Demo-uri', contact: 'Contact', back: 'Înapoi la portofoliu' },
      controls: { theme: 'Temă', palette: 'Paletă', language: 'Limbă' },
      buttons: {
        viewLive: 'Vezi live',
        learnMore: 'Află mai mult',
        contact: 'Contactează-ne',
        bookCall: 'Programează un apel',
        orderNow: 'Comandă acum',
        reserve: 'Rezervă o masă',
        getStarted: 'Începe acum',
        back: 'Înapoi la portofoliu',
      },
      footer: { email: 'Email', phone: 'Telefon', whatsapp: 'WhatsApp' },
      cards: { launch: 'Pornește demo', explore: 'Explorează serviciile' },
      hero: { tagline: 'Experiențe digitale pentru branduri moderne.' },
    },
  };

  const FALLBACK = 'en';

  const getFromTree = (lang, key) => {
    const dictionary = translations[lang] || translations[FALLBACK];
    return key.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dictionary);
  };

  const translatePage = (lang) => {
    const activeLang = translations[lang] ? lang : FALLBACK;
    document.documentElement.setAttribute('lang', activeLang);
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.getAttribute('data-i18n');
      const translation = getFromTree(activeLang, key) ?? getFromTree(FALLBACK, key) ?? key;
      if (element.dataset.i18nAttr) {
        element.setAttribute(element.dataset.i18nAttr, translation);
      } else {
        element.textContent = translation;
      }
    });
  };

  const initLanguagePicker = () => {
    const picker = document.querySelector('[data-language-picker]');
    if (!picker) return;
    if (!picker.children.length) {
      languages.forEach((lang) => {
        const option = document.createElement('option');
        option.value = lang;
        option.textContent = languageLabels[lang];
        picker.appendChild(option);
      });
    }
    picker.value = document.documentElement.lang || FALLBACK;
    picker.addEventListener('change', (event) => {
      translatePage(event.target.value);
    });
  };

  const init = () => {
    translatePage(document.documentElement.lang || FALLBACK);
    initLanguagePicker();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
