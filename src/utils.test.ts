/**
 * @jest-environment jsdom
 */
import { logMessage, createDOMComment } from './utils';

describe('Utils', () => {
  describe('logMessage', () => {
    it('should log a message to console', () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      logMessage('Test message');
      expect(consoleSpy).toHaveBeenCalledWith('LLM Optimization Library: Test message');
      consoleSpy.mockRestore();
    });
  });

  describe('createDOMComment', () => {
    it('should create a DOM comment node', () => {
      const comment = createDOMComment('Test comment');
      expect(comment.nodeType).toBe(Node.COMMENT_NODE);
      expect(comment.textContent).toBe('Test comment');
    });

    it('should create comment with multiline text', () => {
      const text = 'Line 1\nLine 2\nLine 3';
      const comment = createDOMComment(text);
      expect(comment.textContent).toBe(text);
    });
  });
});
