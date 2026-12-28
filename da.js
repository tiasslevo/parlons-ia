// Couleurs et polices de la charte pour Tailwind. Chargé juste après le script Tailwind de chaque page.
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['"Funnel Sans"', "sans-serif"], serif: ['"Funnel Display"', "sans-serif"] },
      colors: {
        zinc: { 50: "#f3f9f5", 100: "#eaf5ef", 200: "#dbe5e0", 300: "#c3d3ca", 400: "#7d8f86", 500: "#5c6c64", 600: "#4d5b55", 700: "#33423b", 800: "#1f3129", 900: "#10201a", 950: "#10201a" },
        emerald: { 50: "#eaf7f0", 100: "#d5f0e1", 200: "#b5e6cb", 300: "#8ad9ae", 400: "#22c57d", 500: "#12a565", 600: "#0b8f55", 700: "#0a7d4a", 800: "#0a6b40", 900: "#0b2a20", 950: "#0b2a20" }
      }
    }
  }
};
