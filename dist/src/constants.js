import metadata from '../package.json' with {type:'json'};
export const APP_VERSION = metadata.version;
export const RENDERER_VERSION = APP_VERSION + '-spessasynth-core';
export const DEFAULT_SAMPLE_RATE = 48000;
export const DEFAULT_RELEASE_SEC = 2.0;
