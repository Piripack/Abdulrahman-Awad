(() => {
  const STORAGE_THEME = 'portfolio-theme';
  const STORAGE_PALETTE = 'portfolio-palette';
  const html = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  const paletteOptions = ['azure', 'violet', 'emerald', 'amber', 'rose'];

  const getStored = (key, fallback) => {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (error) {
      console.warn('Storage unavailable', error);
      return fallback;
    }
  };

  const setStored = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.warn('Storage unavailable', error);
    }
  };

  const applyTheme = (theme) => {
    const safeTheme = theme === 'dark' ? 'dark' : 'light';
    html.setAttribute('data-theme', safeTheme);
    updateMetaTheme();
    setStored(STORAGE_THEME, safeTheme);
  };

  const applyPalette = (palette) => {
    const safePalette = paletteOptions.includes(palette) ? palette : 'azure';
    html.setAttribute('data-palette', safePalette);
    setStored(STORAGE_PALETTE, safePalette);
  };

  const updateMetaTheme = () => {
    if (!metaTheme) return;
    const isDark = html.getAttribute('data-theme') === 'dark';
    const palette = html.getAttribute('data-palette') || 'azure';
    const paletteColor = getPaletteHex(palette, isDark);
    metaTheme.setAttribute('content', paletteColor);
  };

  const getPaletteHex = (palette, isDark) => {
    const colors = {
      azure: isDark ? '#1d4ed8' : '#2563eb',
      violet: isDark ? '#6d28d9' : '#7c3aed',
      emerald: isDark ? '#047857' : '#059669',
      amber: isDark ? '#b45309' : '#d97706',
      rose: isDark ? '#be185d' : '#db2777',
    };
    return colors[palette] || colors.azure;
  };

  const init = () => {
    const initialTheme = getStored(STORAGE_THEME, prefersDark.matches ? 'dark' : 'light');
    const initialPalette = getStored(STORAGE_PALETTE, 'azure');
    applyPalette(initialPalette);
    applyTheme(initialTheme);

    const toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    const palettePicker = document.querySelector('[data-palette-picker]');
    if (palettePicker) {
      palettePicker.innerHTML = '';
      paletteOptions.forEach((palette) => {
        const option = document.createElement('option');
        option.value = palette;
        option.textContent = palette.charAt(0).toUpperCase() + palette.slice(1);
        palettePicker.appendChild(option);
      });
      palettePicker.value = html.getAttribute('data-palette') || 'azure';
      palettePicker.addEventListener('change', (event) => {
        applyPalette(event.target.value);
        updateMetaTheme();
      });
    }

    prefersDark.addEventListener('change', (event) => {
      const storedTheme = getStored(STORAGE_THEME, null);
      if (!storedTheme) {
        applyTheme(event.matches ? 'dark' : 'light');
      } else {
        updateMetaTheme();
      }
    });

    updateMetaTheme();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
