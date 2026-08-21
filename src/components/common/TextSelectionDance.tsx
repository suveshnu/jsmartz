import React, { useEffect } from 'react';

/**
 * TextSelectionDance
 * Adds a smooth and playful subtle dance / bounce motion effect
 * to the selected text element across the entire website.
 */
export const TextSelectionDance: React.FC = () => {
  useEffect(() => {
    let lastTargetElement: HTMLElement | null = null;
    let animationTimeout: any = null;

    const handleSelection = () => {
      const selection = window.getSelection();
      
      // If selection is empty or collapsed, remove dance class from previous element
      if (!selection || selection.isCollapsed || !selection.toString().trim()) {
        if (lastTargetElement) {
          lastTargetElement.classList.remove('text-selection-dancing');
          lastTargetElement = null;
        }
        return;
      }

      // Find the element containing the selection
      const anchorNode = selection.anchorNode;
      if (!anchorNode) return;

      let targetEl: HTMLElement | null =
        anchorNode.nodeType === Node.ELEMENT_NODE
          ? (anchorNode as HTMLElement)
          : anchorNode.parentElement;

      // Avoid applying animation to full html/body or interactive input fields
      if (!targetEl || targetEl === document.body || targetEl === document.documentElement) {
        if (selection.focusNode && selection.focusNode.parentElement) {
          targetEl = selection.focusNode.parentElement;
        }
      }

      if (targetEl && targetEl !== document.body && targetEl !== document.documentElement) {
        // If we switched elements, remove old class
        if (lastTargetElement && lastTargetElement !== targetEl) {
          lastTargetElement.classList.remove('text-selection-dancing');
        }

        lastTargetElement = targetEl;
        
        // Remove and re-add class to trigger a fresh smooth animation
        targetEl.classList.remove('text-selection-dancing');
        // Force reflow
        void targetEl.offsetWidth;
        targetEl.classList.add('text-selection-dancing');

        clearTimeout(animationTimeout);
        animationTimeout = setTimeout(() => {
          if (targetEl) {
            targetEl.classList.remove('text-selection-dancing');
          }
        }, 750);
      }
    };

    // Listen to selection events
    document.addEventListener('selectionchange', handleSelection);
    document.addEventListener('mouseup', handleSelection);
    document.addEventListener('touchend', handleSelection);

    return () => {
      document.removeEventListener('selectionchange', handleSelection);
      document.removeEventListener('mouseup', handleSelection);
      document.removeEventListener('touchend', handleSelection);
      if (lastTargetElement) {
        lastTargetElement.classList.remove('text-selection-dancing');
      }
      clearTimeout(animationTimeout);
    };
  }, []);

  return null;
};
