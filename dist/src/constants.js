import metadata from '../package.json' with {type:'json'};
export const APP_VERSION = metadata.version;
export const RENDERER_VERSION = APP_VERSION + '-spessasynth-core';
// Both the studio controls and the game use this scale. Explicit scores win.
export const performanceLevel=Object.freeze({raw:42,working:78,tight:96});
export const pitchFlexible=program=>program===22||(program>=24&&program<=44)||(program>=56&&program<=87);
export const DEFAULT_SAMPLE_RATE = 48000;
export const DEFAULT_RELEASE_SEC = 3.2;
