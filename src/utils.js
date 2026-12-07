/**
 * Utility functions for My Flashcard
 * ES Module (type="module" in package.json)
 */

/**
 * Format a number with Vietnamese locale (thousands separator)
 * @param {number} num - Number to format
 * @param {Object} options - Optional Intl.NumberFormat options
 * @returns {string} Formatted number string
 */
export function formatNumberVN(num, options = {}) {
  return new Intl.NumberFormat('vi-VN', {
    useGrouping: true,
    ...options
  }).format(num);
}