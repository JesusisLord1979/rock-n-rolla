import {validateGenre} from './schema.js';

export function freezeDeep(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.values(value).forEach(freezeDeep);
    Object.freeze(value);
  }
  return value;
}

// JSON arrays are complete substitutions. Objects inherit named fields.
// A silent-to-played role changes variant and therefore replaces the object.
function merge(parent, delta) {
  if (Array.isArray(delta)) return delta.map(item => merge(undefined, item));
  if (delta === null || typeof delta !== 'object') return delta;
  if (![null, Object.prototype].includes(Object.getPrototypeOf(delta))) throw new TypeError('Expected JSON object');
  const changesVoiceVariant = delta.silent === true || (parent?.silent === true && 'patch' in delta);
  const result = changesVoiceVariant ? {} : {...parent};
  for (const [key, value] of Object.entries(delta)) {
    if (['constructor','prototype','__proto__'].includes(key)) throw new Error('Illegal genre key ' + key);
    result[key] = merge(result[key], value);
  }
  return result;
}

export function compileRegistry(records, presets) {
  const byId = new Map();
  const compiled = Object.create(null);
  const visiting = new Set();
  for (const entry of records) {
    if (!/^[a-z0-9_]+$/.test(entry.id) || typeof entry.id !== 'string' || byId.has(entry.id)) {
      throw new Error('Invalid or duplicate genre ID ' + entry.id);
    }
    if (!entry.delta || typeof entry.delta !== 'object' || Array.isArray(entry.delta)) {
      throw new TypeError(entry.id + ': expected profile delta');
    }
    byId.set(entry.id, entry);
  }
  function resolve(id) {
    if (Object.hasOwn(compiled, id)) return compiled[id];
    if (visiting.has(id)) throw new Error('Cyclic genre inheritance at ' + id);
    const record = byId.get(id);
    if (!record) throw new Error('Unknown parent ' + id);
    visiting.add(id);
    const parent = record.parent == null ? {} : resolve(record.parent);
    const result = merge(parent, record.delta);
    validateGenre(result, presets, id);
    visiting.delete(id);
    compiled[id] = freezeDeep(result);
    return compiled[id];
  }
  for (const id of byId.keys()) resolve(id);
  return Object.freeze(compiled);
}
