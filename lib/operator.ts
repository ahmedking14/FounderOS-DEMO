/**
 * Single source of truth for the operator running this OS.
 * Display surfaces (home greeting, org chart, brain graph, life map, etc.)
 * import from here — never hardcode the name in a page or seed string.
 */
export const OPERATOR_FIRST = 'Ahmed';
export const OPERATOR_FULL = 'Ahmed King';
export const OPERATOR_ROLE = 'Operator';
/** Human-owner label on workflow steps (e.g. "Ahmed · Founder"). */
export const OPERATOR_OWNER = `${OPERATOR_FIRST} · Founder`;
/** Center node on the life map. */
export const OPERATOR_LIFE_LABEL = `${OPERATOR_FIRST}'s Life`;
/** Newsletter / Beehiiv card copy. */
export const OPERATOR_NEWSLETTER = `${OPERATOR_FIRST}'s Newsletter`;
