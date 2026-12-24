// Playing on a phone: some jobs are clumsy without a keyboard or need you to play by hand. They wait on a list for the PC.
// What the player says about a job always wins over the rule.
const KEYS = new Set(['vials']); // systems that lean on keyboard shortcuts
export const waitsForPc = (v, said = {}) => said[v.id] ?? (KEYS.has(v.id.split(':')[0]) || v.kind === 'fight' || v.when === 'active');
