/**
 * Configuration for WAO library
 */

/**
 * Configuration options for WAO
 */
export interface WAOConfig {
  /** Enable debug logging */
  debug?: boolean;
  /** Custom CSS class prefix for WAO elements */
  classPrefix?: string;
  /** Position of the toggle button */
  togglePosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  /** Whether to show the toggle button */
  showToggle?: boolean;
  /** Custom styles for optimized elements */
  customStyles?: {
    primaryColor?: string;
    secondaryColor?: string;
    tertiaryColor?: string;
    backgroundColor?: string;
    borderRadius?: string;
  };
  /** Accessibility analysis settings */
  accessibility?: {
    /** Enable automatic accessibility analysis */
    autoAnalyze?: boolean;
    /** Highlight accessibility issues */
    highlightIssues?: boolean;
  };
}

/**
 * Default configuration
 */
export const defaultConfig: Required<WAOConfig> = {
  debug: false,
  classPrefix: 'wao',
  togglePosition: 'bottom-right',
  showToggle: true,
  customStyles: {
    primaryColor: '#e74c3c',
    secondaryColor: '#f39c12',
    tertiaryColor: '#95a5a6',
    backgroundColor: '#f8f9fa',
    borderRadius: '4px',
  },
  accessibility: {
    autoAnalyze: false,
    highlightIssues: true,
  },
};

/**
 * Current configuration
 */
let currentConfig: Required<WAOConfig> = { ...defaultConfig };

/**
 * Get the current configuration
 */
export function getConfig(): Readonly<Required<WAOConfig>> {
  return { ...currentConfig };
}

/**
 * Update the configuration
 * @param config - Partial configuration to merge with current config
 */
export function setConfig(config: Partial<WAOConfig>): void {
  currentConfig = {
    ...currentConfig,
    ...config,
    customStyles: {
      ...currentConfig.customStyles,
      ...config.customStyles,
    },
    accessibility: {
      ...currentConfig.accessibility,
      ...config.accessibility,
    },
  };
}

/**
 * Reset configuration to defaults
 */
export function resetConfig(): void {
  currentConfig = { ...defaultConfig };
}

/**
 * Debug log helper
 * @param message - Message to log
 * @param data - Optional data to log
 */
export function debugLog(message: string, data?: unknown): void {
  if (currentConfig.debug) {
    // eslint-disable-next-line no-console
    console.log(`[WAO Debug] ${message}`, data ?? '');
  }
}
