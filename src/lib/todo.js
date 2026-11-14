// Marks a value the client still has to supply. Components render it as a "Coming soon" slot.
export const todo = (note) => ({ todo: note });
export const isTodo = (v) => v !== null && typeof v === 'object' && typeof v.todo === 'string';
