/**
 * @jest-environment jsdom
 */
import {
  activateOptimizer,
  deactivateOptimizer,
  describeElementVisually,
  isActivated,
} from './core';

describe('WAO Core', () => {
  beforeEach(() => {
    // Reset DOM before each test
    document.body.innerHTML = '<div id="test-element">Test Content</div>';
    // Deactivate if already active
    if (isActivated()) {
      deactivateOptimizer();
    }
  });

  afterEach(() => {
    // Clean up after each test
    if (isActivated()) {
      deactivateOptimizer();
    }
  });

  describe('Activation', () => {
    it('should not be activated initially', () => {
      expect(isActivated()).toBe(false);
    });

    it('should activate the optimizer', () => {
      activateOptimizer(document.body);
      expect(isActivated()).toBe(true);
      expect(document.body.getAttribute('data-wao-active')).toBe('true');
    });

    it('should inject styles when activated', () => {
      activateOptimizer(document.body);
      const styleElement = document.getElementById('wao-styles');
      expect(styleElement).toBeTruthy();
      expect(styleElement?.tagName).toBe('STYLE');
    });

    it('should add toggle button when activated', () => {
      activateOptimizer(document.body);
      const toggleButton = document.querySelector('.wao-toggle');
      expect(toggleButton).toBeTruthy();
      expect(toggleButton?.tagName).toBe('BUTTON');
    });

    it('should not activate twice', () => {
      activateOptimizer(document.body);
      const firstActivation = isActivated();
      activateOptimizer(document.body);
      const secondActivation = isActivated();
      expect(firstActivation).toBe(secondActivation);
      expect(isActivated()).toBe(true);
    });
  });

  describe('Deactivation', () => {
    it('should deactivate the optimizer', () => {
      activateOptimizer(document.body);
      expect(isActivated()).toBe(true);
      deactivateOptimizer();
      expect(isActivated()).toBe(false);
      expect(document.body.getAttribute('data-wao-active')).toBeNull();
    });

    it('should remove styles when deactivated', () => {
      activateOptimizer(document.body);
      deactivateOptimizer();
      const styleElement = document.getElementById('wao-styles');
      expect(styleElement).toBeNull();
    });

    it('should remove toggle button when deactivated', () => {
      activateOptimizer(document.body);
      deactivateOptimizer();
      const toggleButton = document.querySelector('.wao-toggle');
      expect(toggleButton).toBeNull();
    });

    it('should handle deactivation when not active', () => {
      expect(() => deactivateOptimizer()).not.toThrow();
      expect(isActivated()).toBe(false);
    });
  });

  describe('Element Description', () => {
    beforeEach(() => {
      activateOptimizer(document.body);
    });

    it('should describe an element visually', () => {
      describeElementVisually('#test-element', 'Test description', 'div');
      const optimizedElement = document.querySelector('.wao-optimized-element');
      expect(optimizedElement).toBeTruthy();
    });

    it('should add description text to element', () => {
      describeElementVisually('#test-element', 'Test description', 'div');
      const description = document.querySelector('.wao-description');
      expect(description?.textContent).toContain('Test description');
    });

    it('should add element type tag', () => {
      describeElementVisually('#test-element', 'Test description', 'div');
      const tag = document.querySelector('.wao-tag');
      expect(tag?.textContent).toBe('<div>');
    });

    it('should add importance class when specified', () => {
      describeElementVisually('#test-element', 'Test description', 'div', {
        importance: 'primary',
      });
      const optimizedElement = document.querySelector('.wao-optimized-element');
      expect(optimizedElement?.classList.contains('wao-importance-primary')).toBe(true);
    });

    it('should add role when specified', () => {
      describeElementVisually('#test-element', 'Test description', 'div', {
        role: 'navigation',
      });
      const role = document.querySelector('.wao-role');
      expect(role?.textContent).toBe('navigation');
    });

    it('should handle non-existent elements gracefully', () => {
      expect(() => {
        describeElementVisually('#non-existent', 'Test description', 'div');
      }).not.toThrow();
    });

    it('should not describe when not activated', () => {
      deactivateOptimizer();
      describeElementVisually('#test-element', 'Test description', 'div');
      const optimizedElement = document.querySelector('.wao-optimized-element');
      expect(optimizedElement).toBeNull();
    });
  });

  describe('Global API', () => {
    it('should expose WAO API on window', () => {
      expect(window.WAO).toBeDefined();
      expect(typeof window.WAO.activateOptimizer).toBe('function');
      expect(typeof window.WAO.deactivateOptimizer).toBe('function');
      expect(typeof window.WAO.describeElementVisually).toBe('function');
      expect(typeof window.WAO.isActivated).toBe('function');
    });
  });

  describe('Data Attribute Observer', () => {
    it('should activate when data-wao-active attribute is set', () => {
      expect(isActivated()).toBe(false);
      document.body.setAttribute('data-wao-active', 'true');
      // Wait for MutationObserver
      return new Promise(resolve => {
        setTimeout(() => {
          expect(isActivated()).toBe(true);
          resolve(undefined);
        }, 100);
      });
    });

    it('should deactivate when data-wao-active attribute is removed', () => {
      activateOptimizer(document.body);
      expect(isActivated()).toBe(true);
      document.body.removeAttribute('data-wao-active');
      // Wait for MutationObserver
      return new Promise(resolve => {
        setTimeout(() => {
          expect(isActivated()).toBe(false);
          resolve(undefined);
        }, 100);
      });
    });
  });
});
