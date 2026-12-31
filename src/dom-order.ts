/**
 * Selector queries whose results must follow the page.
 *
 * The DOM standard says `querySelectorAll` returns matches in document order.
 * jsdom 27 and later do not always do so for a selector list that mixes type
 * selectors with attribute or class selectors: the matches come back grouped by
 * selector. Code that reads a page top to bottom (plan cards, outlines, role
 * lists) uses this helper so that the result does not depend on the engine.
 */

const FOLLOWING = 4; // Node.DOCUMENT_POSITION_FOLLOWING

export function queryAllInOrder(root: ParentNode, selector: string): Element[] {
  return Array.from(root.querySelectorAll(selector)).sort((a, b) => {
    if (a === b) return 0;
    return a.compareDocumentPosition(b) & FOLLOWING ? -1 : 1;
  });
}
