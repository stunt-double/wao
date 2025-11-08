import {
  activateOptimizer,
  deactivateOptimizer,
  describeElementVisually,
  defineInteraction,
  describePage,
  describeDataFlow,
  analyzeAccessibility,
  extractSemanticStructure,
  highlightElementRole,
  isActivated,
} from './core';

import { setConfig, getConfig, resetConfig } from './config';

// Export all core functions
export {
  activateOptimizer,
  deactivateOptimizer,
  describeElementVisually,
  defineInteraction,
  describePage,
  describeDataFlow,
  analyzeAccessibility,
  extractSemanticStructure,
  highlightElementRole,
  isActivated,
  // Configuration functions
  setConfig,
  getConfig,
  resetConfig,
};

// Export types
export type {
  ElementDescription,
  InteractionMapping,
  PageStructure,
  DataFlow,
  AccessibilityInfo,
  WAOApi,
  ElementOptions,
  InteractionType,
} from './types';

export type { WAOConfig } from './config';

// Note: React components are available via '@stdbl/wao/react'
