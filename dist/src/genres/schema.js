import {meters} from './meter.js';
// Draft 2020-12 schema. The dependency-free checker below implements the keywords
// used here so the browser, game export, build, and unit tests share one contract.
const number = (minimum, maximum) => ({ type: 'number', minimum, maximum });
const integer = (minimum, maximum) => ({ ...number(minimum, maximum), type: 'integer' });
const string = { type: 'string', minLength: 1 };
const enumeration = (...values) => ({ enum: values });
const array = (items, minItems = 1, maxItems = 256) => ({ type: 'array', items, minItems, maxItems });
const object = (properties, required = Object.keys(properties)) => ({
  type: 'object', properties, required, additionalProperties: false
});
const roles = ['lead', 'comp', 'bass', 'drums'];
const eachRole = field => Object.fromEntries(roles.map(role => [role, field]));
const patch = object({
  bank: string, msb: integer(0, 128), lsb: integer(0, 127), program: integer(0, 127)
});
const voice = object({
  instrument: string, patch, gainDb: number(-96, 0), pan: number(-100, 100),
  velocity: array(integer(1, 127), 2, 2)
});
const silent = object({ instrument: string, silent: { const: true } });
export const GENRE_SCHEMA = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  ...object({
    instrumentation: object({
      lead: voice, comp: voice, bass: voice, drums: { oneOf: [silent, voice] }, accent: voice
    }, roles),
    groove: object({
      meter: enumeration(...meters),
      bpm: object({min: integer(30, 320), default: integer(30, 320), max: integer(30, 320)}),
      subdivision: enumeration('straight_8th', 'swung_8th', 'straight_16th', 'swung_16th', 'shuffle', 'half_time', 'double_time'),
      swing: number(0.5, 0.75), timingMs: object(eachRole(number(-50, 50))),
      ghostDensity: number(0, 1), velocityJitter: number(0, 32)
    }),
    harmony: object({
      scale: string, pitchClasses: array(integer(0, 11), 2, 12), voicing: string,
      progression: array(array(integer(0, 11), 1, 8)), transitions: array(array(number(0, 1))),
      cadence: string, maxLeap: integer(1, 24), contour: string
    }),
    gestures: object({lead: string, comp: string, bass: string, drums: string, accentPattern:string, gate:number(0.05,1)}),
    arrangement: object({
      form: array(string), bars: array(integer(1, 128)), energy: array(number(0, 1)),
      rare: array(object({type: enumeration('stop_time', 'drum_pickup', 'bass_walkdown'), probability: number(0.10, 0.20)})),
      forbidden: array(string)
    }),
    dsp: object({
      era: enumeration('horn','disc','mono','basement','early','tape','glass','war','modern','chess_mono_54','jump_club_52','atlantic_king_52','doowop_hall_53'),
      highPassHz: number(0, 1000), lowPassHz: number(1000, 24000),
      bus: enumeration('mono','stereo'), surface: {type:'boolean'}, targetLufs: {const:-14},
      room: string, amp: string
    })
  })
};

function check(value, schema, path) {
  const fail = reason => { throw new TypeError(path + ': ' + reason); };
  if (schema.oneOf) {
    const matches = schema.oneOf.filter(branch => {
      try { check(value, branch, path); return true; } catch { return false; }
    });
    if (matches.length !== 1) fail('requires a silent role or a complete patch and mix');
    return;
  }
  if ('const' in schema && value !== schema.const) fail('must equal ' + schema.const);
  if (schema.enum && !schema.enum.includes(value)) fail('expected one of ' + schema.enum.join(', '));
  if (schema.type === 'object') {
    if (!value || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) fail('expected object');
    for (const key of schema.required) if (!Object.hasOwn(value, key)) fail('missing ' + key);
    for (const [key, child] of Object.entries(value)) {
      if (!Object.hasOwn(schema.properties, key)) fail('unknown property ' + key);
      check(child, schema.properties[key], path + '.' + key);
    }
  } else if (schema.type === 'array') {
    if (!Array.isArray(value) || value.length < schema.minItems || value.length > schema.maxItems) fail('invalid array length');
    value.forEach((item, i) => check(item, schema.items, path + '[' + i + ']'));
  } else if (schema.type === 'number' || schema.type === 'integer') {
    if (!Number.isFinite(value) || value < schema.minimum || value > schema.maximum ||
        (schema.type === 'integer' && !Number.isInteger(value))) fail('number out of range');
  } else if (schema.type && (typeof value !== schema.type || (schema.minLength && !value.trim()))) {
    fail('expected nonempty ' + schema.type);
  }
}

export function patchKey({bank, msb, lsb, program}) {
  return [bank, msb, lsb, program].join(':');
}

export function validateGenre(profile, presets, id = 'genre') {
  check(profile, GENRE_SCHEMA, id);
  const {bpm} = profile.groove;
  if (bpm.min > bpm.default || bpm.default > bpm.max) throw new RangeError(id + ': unordered BPM range');
  const {pitchClasses, progression, transitions} = profile.harmony;
  if (new Set(pitchClasses).size !== pitchClasses.length) throw new Error(id + ': duplicate pitch class');
  if (transitions.length !== progression.length || transitions.some(row =>
    row.length !== progression.length || Math.abs(row.reduce((a,b) => a + b, 0) - 1) > 1e-8)) {
    throw new Error(id + ': invalid harmonic transition matrix');
  }
  if (!/^(?:[0-9a-f]){1,16}$/.test(profile.gestures.accentPattern) || [...profile.gestures.accentPattern].sort().join('') !== profile.gestures.accentPattern || new Set(profile.gestures.accentPattern).size !== profile.gestures.accentPattern.length) throw new Error(id + ': invalid sixteenth-note accent pattern');
  const {form, bars, energy} = profile.arrangement;
  if (form.length !== bars.length || bars.length !== energy.length) throw new Error(id + ': unmatched form, bars and energy');
  for (const [role, voice] of Object.entries(profile.instrumentation)) {
    if (voice.silent) continue;
    if (voice.velocity[0] > voice.velocity[1]) throw new Error(id + ': unordered velocity range for ' + role);
    if ((role === 'drums') !== (voice.patch.msb === 128)) throw new Error(id + ': incorrect percussion bank for ' + role);
    if (presets && !presets.has(patchKey(voice.patch))) throw new Error(id + ': missing SoundFont preset ' + patchKey(voice.patch));
  }
  return profile;
}
