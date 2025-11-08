/**
 * @jest-environment jsdom
 */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { WAOProvider, useWAO, WAOToggle, WAOElement } from './react';
import { deactivateOptimizer, isActivated } from './core';

// Helper component to test useWAO hook
const TestComponent: React.FC = () => {
  const { isActive, activate, deactivate } = useWAO();
  return (
    <div>
      <div data-testid="status">{isActive ? 'Active' : 'Inactive'}</div>
      <button onClick={activate} data-testid="activate">
        Activate
      </button>
      <button onClick={deactivate} data-testid="deactivate">
        Deactivate
      </button>
    </div>
  );
};

describe('WAO React', () => {
  beforeEach(() => {
    // Reset DOM
    document.body.innerHTML = '';
    // Deactivate if active
    if (isActivated()) {
      deactivateOptimizer();
    }
  });

  afterEach(() => {
    // Clean up
    if (isActivated()) {
      deactivateOptimizer();
    }
  });

  describe('useWAO Hook', () => {
    it('should provide WAO functionality', () => {
      render(
        <WAOProvider>
          <TestComponent />
        </WAOProvider>,
      );

      const status = screen.getByTestId('status');
      expect(status.textContent).toBe('Inactive');
    });

    it('should activate WAO when activate is called', async () => {
      render(
        <WAOProvider>
          <TestComponent />
        </WAOProvider>,
      );

      const activateButton = screen.getByTestId('activate');
      fireEvent.click(activateButton);

      await waitFor(() => {
        const status = screen.getByTestId('status');
        expect(status.textContent).toBe('Active');
      });
    });

    it('should deactivate WAO when deactivate is called', async () => {
      render(
        <WAOProvider>
          <TestComponent />
        </WAOProvider>,
      );

      const activateButton = screen.getByTestId('activate');
      const deactivateButton = screen.getByTestId('deactivate');

      fireEvent.click(activateButton);
      await waitFor(() => {
        const status = screen.getByTestId('status');
        expect(status.textContent).toBe('Active');
      });

      fireEvent.click(deactivateButton);
      await waitFor(() => {
        const status = screen.getByTestId('status');
        expect(status.textContent).toBe('Inactive');
      });
    });
  });

  describe('WAOProvider', () => {
    it('should render children', () => {
      render(
        <WAOProvider>
          <div data-testid="child">Child Content</div>
        </WAOProvider>,
      );

      expect(screen.getByTestId('child')).toBeInTheDocument();
    });

    it('should auto-activate when autoActivate is true', async () => {
      render(
        <WAOProvider autoActivate={true}>
          <TestComponent />
        </WAOProvider>,
      );

      await waitFor(
        () => {
          const status = screen.getByTestId('status');
          expect(status.textContent).toBe('Active');
        },
        { timeout: 1000 },
      );
    });
  });

  describe('WAOToggle', () => {
    it('should render toggle button', () => {
      render(
        <WAOProvider>
          <WAOToggle />
        </WAOProvider>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
      expect(button.textContent).toContain('Activate Optimization');
    });

    it('should toggle WAO state when clicked', async () => {
      render(
        <WAOProvider>
          <WAOToggle />
          <TestComponent />
        </WAOProvider>,
      );

      const toggleButton = screen.getByText(/Activate Optimization/i);
      fireEvent.click(toggleButton);

      await waitFor(() => {
        const status = screen.getByTestId('status');
        expect(status.textContent).toBe('Active');
      });

      const deactivateButton = screen.getByText(/Deactivate Optimization/i);
      fireEvent.click(deactivateButton);

      await waitFor(() => {
        const status = screen.getByTestId('status');
        expect(status.textContent).toBe('Inactive');
      });
    });

    it('should apply custom className', () => {
      render(
        <WAOProvider>
          <WAOToggle className="custom-class" />
        </WAOProvider>,
      );

      const button = screen.getByRole('button');
      expect(button.className).toContain('custom-class');
    });
  });

  describe('WAOElement', () => {
    beforeEach(() => {
      document.body.innerHTML = '<div id="test-element">Test Content</div>';
    });

    it('should not describe element when WAO is inactive', () => {
      render(
        <WAOProvider>
          <WAOElement selector="#test-element" description="Test description" elementType="div" />
        </WAOProvider>,
      );

      const optimizedElement = document.querySelector('.wao-optimized-element');
      expect(optimizedElement).toBeNull();
    });

    it('should describe element when WAO is active', async () => {
      render(
        <WAOProvider autoActivate={true}>
          <WAOElement selector="#test-element" description="Test description" elementType="div" />
        </WAOProvider>,
      );

      await waitFor(
        () => {
          const optimizedElement = document.querySelector('.wao-optimized-element');
          expect(optimizedElement).toBeTruthy();
        },
        { timeout: 1000 },
      );
    });
  });
});
