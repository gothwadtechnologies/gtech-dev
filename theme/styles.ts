
/**
 * Master Theme Logic
 * Use these constants in all screens to ensure 100% consistency 
 * between Light and Dark modes.
 */

export const themeClasses = {
  // Main background for screens
  screen: "bg-background dark:bg-background-dark transition-colors duration-300",
  
  // Standard text colors
  textPrimary: "text-secondary dark:text-secondary-dark",
  textSecondary: "text-gray-500 dark:text-gray-400",
  textMuted: "text-gray-400 dark:text-gray-500",
  
  // Surface/Card styles
  card: "bg-surface dark:bg-surface-dark border border-black/5 dark:border-white/5 shadow-sm transition-colors duration-300",
  
  // Input styles
  input: "bg-m3-container dark:bg-m3-container-dark text-secondary dark:text-secondary-dark border-b-2 border-transparent focus:border-primary outline-none transition-all",
  
  // Nav/TopBar styles
  nav: "bg-surface dark:bg-surface-dark border-black/5 dark:border-white/5 transition-colors duration-300"
};
