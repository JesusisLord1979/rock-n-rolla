import {backingTrio,phraseBends,chordSlide,chordCurl} from './articulations.js';
import {pitchFlexible} from './constants.js';
import {sections as sectionGear} from './genres/archetypes/sections.js';
import {specialistBanks} from './banks.js';
import {planBanks,responses,clusterRooms,usesPercussionLane} from './routing.js';
import {setupParts,shapeParts,surfModes} from './ensemble.js';
import {accordion} from "./pocket.js";
import {guitarPlan} from "./guitar.js";
import {performWinds} from "./winds.js";
import {fretboard,medium} from "./studio.js";
import {resolveDrumKit,resolveMelodicInstrument} from "./instrument_map.js";
// Rock N Rolla Song Workshop v0.12.0 — Shared Performance Timeline
// Produces one canonical absolute-tick performance used identically by
// SpessaSynth stem rendering, live listening, stem WAV, master WAV, and MIDI export.

import { clamp } from "./composer.js";
import { DRUM_HIT_MAP, resolveSongInstruments } from "./instrument_map.js";

export const PERFORMANCE_PPQ = 960;
export const TICKS_PER_EIGHTH = PERFORMANCE_PPQ / 2; // 480
export const PITCH_BEND_CENTER = 8192;
export const PITCH_BEND_RANGE_SEMITONES = 2;

function parseMeter(meterStr) {
  const parts = String(meterStr || "4/4").split("/");
  const num = clamp(parseInt(parts[0], 10) || 4, 1, 32);
  const den = parseInt(parts[1], 10) || 4;
  const denPow = Math.max(0, Math.round(Math.log2(den)));
  return { num, den: Math.pow(2, denPow), denPow };
}

function semitonesToPitchBend(semitones, rangeSemitones = PITCH_BEND_RANGE_SEMITONES) {
  const norm = clamp(semitones / Math.max(0.5, rangeSemitones), -1, 1);
  return clamp(Math.round(PITCH_BEND_CENTER + norm * 8191), 0, 16383);
}

function buildTrackInitEvents(channel, patch, isMonophonic, pan = 64) {
  const events = [];
  // Bank Select MSB (CC 0), Bank Select LSB (CC 32), Program Change
  events.push({ tick: 0, order: 2, type: "cc", channel, controller: 0, value: patch.bankMSB & 0x7f });
  events.push({ tick: 0, order: 3, type: "cc", channel, controller: 32, value: patch.bankLSB & 0x7f });
  events.push({ tick: 0, order: 4, type: "program", channel, program: patch.program & 0x7f });
  // Volume compensation (CC 7), Expression (CC 11), Pan (CC 10), Reset Reverb/Chorus sends to 0 (no duplicated effects)
  events.push({ tick: 0, order: 5, type: "cc", channel, controller: 7, value: clamp(patch.cc7, 0, 127) });
  events.push({ tick: 0, order: 6, type: "cc", channel, controller: 11, value: 127 });
  events.push({ tick: 0, order: 7, type: "cc", channel, controller: 10, value: clamp(pan, 0, 127) });
  events.push({ tick: 0, order: 8, type: "cc", channel, controller: 91, value: 0 }); // Reverb send 0
  events.push({ tick: 0, order: 9, type: "cc", channel, controller: 93, value: 0 }); // Chorus send 0

  if (isMonophonic) {
    // Initialize RPN 0,0 Pitch Bend Sensitivity to +/- 2 semitones, then null RPN (127, 127)
    events.push({ tick: 0, order: 10, type: "cc", channel, controller: 101, value: 0 });
    events.push({ tick: 0, order: 11, type: "cc", channel, controller: 100, value: 0 });
    events.push({ tick: 0, order: 12, type: "cc", channel, controller: 6, value: PITCH_BEND_RANGE_SEMITONES });
    events.push({ tick: 0, order: 13, type: "cc", channel, controller: 38, value: 0 });
    events.push({ tick: 0, order: 14, type: "cc", channel, controller: 101, value: 127 });
    events.push({ tick: 0, order: 15, type: "cc", channel, controller: 100, value: 127 });
    events.push({ tick: 0, order: 16, type: "pitchBend", channel, value: PITCH_BEND_CENTER });
  }
  return events;
}

/**
 * Normalize note-ons and note-offs on a channel:
 * - Clamp pitches 0..127 and velocities 1..127
 * - End any overlapping repeated pitch before retriggering
 * - Guarantee every note-on has a matching note-off
 */
function finalizeNotesToEvents(rawNotes, channel, extraControlEvents, endTick) {
  const sorted = rawNotes
    .map((n, idx) => ({
      startTick: Math.max(0, Math.round(n.startTick)),
      endTick: Math.max(Math.round(n.startTick) + 1, Math.round(n.endTick)),
      pitch: clamp(Math.round(n.pitch), 0, 127),
      velocity: clamp(Math.round(n.velocity), 1, 127),
      idx
    }))
    .sort((a, b) => a.startTick - b.startTick || a.pitch - b.pitch || a.idx - b.idx);

  // Resolve overlapping repeated pitches on the same channel
  const activeByPitch = new Map();
  const cleanNotes = [];
  for (const n of sorted) {
    const prev = activeByPitch.get(n.pitch);
    if (prev && prev.endTick > n.startTick) {
      prev.endTick = Math.max(prev.startTick + 1, n.startTick - 1);
      if (n.startTick <= prev.startTick) {
        n.startTick = prev.endTick;
        if (n.endTick <= n.startTick) n.endTick = n.startTick + 1;
      }
    }
    cleanNotes.push(n);
    activeByPitch.set(n.pitch, n);
  }

  const events = [...extraControlEvents];
  for (const n of cleanNotes) {
    events.push({ tick: n.startTick, order: 30, type: "noteOn", channel, pitch: n.pitch, velocity: n.velocity });
    events.push({ tick: n.endTick, order: 20, type: "noteOff", channel, pitch: n.pitch, velocity: 0 });
  }

  // Sort deterministically: noteOff (order 20) before noteOn (order 30) at same tick
  events.sort((a, b) => a.tick - b.tick || a.order - b.order);

  const lastEventTick = events.length ? events[events.length - 1].tick : 0;
  const trackEndTick = Math.max(endTick, lastEventTick);

  return { events, noteCount: cleanNotes.length, trackEndTick };
}

// Integrate player intonation with existing guitar and wind expression.
// Shifting the scheduled wheel values avoids stomping a player's slides.
function detuneLead(ctrl,offsets,notes){
  if(!offsets.length)return;
  const curve=ctrl.filter(e=>e.channel===0 && e.type==='pitchBend').sort((a,b)=>a.tick-b.tick);
  const ordered=notes.slice().sort((a,b)=>a.startTick-b.startTick);
  offsets.sort((a,b)=>a.start-b.start);
  let c=0,i=0;
  for(const [j,note] of ordered.entries()){
    while(i+1<offsets.length && offsets[i+1].start<=note.startTick)i++;
    const {start,stop,cents}=offsets[i];
    if(note.startTick<start || note.startTick>=stop)continue;
    const end=Math.min(note.endTick,ordered[j+1]?.startTick??Infinity);
    const delta=Math.round(cents*8192/200);
    while(c<curve.length&&curve[c].tick<note.startTick)c++;
    if(curve[c]?.tick!==note.startTick||curve[c].order<25)
      ctrl.push({tick:note.startTick,order:25,type:'pitchBend',channel:0,value:8192+delta});
    for(;c<curve.length && curve[c].tick<end;c++){
      const e=curve[c];
      if(e.tick>note.startTick||e.order>=25)e.value=clamp(e.value+delta,0,16383);
    }
    ctrl.push({tick:end,order:21,type:'pitchBend',channel:0,value:8192});
  }
}

/**
 * Build canonical shared performance timeline from a composed song.
 * @param {object} song Output of composeFullSong()
 * @param {object} [profile] Optional { availablePresets } for SF2 preset validation
 */
export function buildPerformance(song, profile = {}) {
  const modern=song.spec.blueprintVersion>=26;
  const genreId=song.spec.genreId;
  const launch=modern && Object.hasOwn(clusterRooms,genreId);
  // A compound-meter beat spans three eighths. MIDI tempo is always
  // quarter notes per minute, while the musician sees dotted beats.
  const compound=launch&&['6/8','12/8'].includes(song.meter);
  const bpm = clamp(Number(song.bpm) || 120, 40, 260)*(compound?1.5:1);
  const meterStr = song.meter || "4/4";
  const meter = parseMeter(meterStr);
  const gear={...song.spec};
  // Explicit patch changes must also switch articulation, so a keyboard
  // selected on a guitar track never runs through guitar fingering or bends.
  for(const [key,selection] of [['leadGear',gear.library17],['rhythmGear',gear.routeChords]]){
    const voice=specialistBanks[selection];
    if(gear.soundMode && voice?.[2])gear[key]=voice[2];
  }
  const effDNA={...song.effDNA};
  const studio={style:gear.primaryStyleId,session18:song.study,legacyDrive:gear.session18==="classic",eraMode:!!gear.eraMode,matchLevel:!!gear.matchLevel,surface:!!gear.surface,amp:gear.amp||'direct',cab:gear.cab||'auto',recording:gear.recording==='auto'?medium(gear.year||effDNA.primaryStyle?.year,!!gear.eraMode):gear.recording||'digital'};
  studio.legacyMeter=(!gear.soundMode || gear.soundMode==='base') && !gear.tempoFeel && !gear.genreDNA;
  setupParts(gear,effDNA,studio);
  if(gear.recording&&effDNA.room==='parlor_1910_horn')effDNA.room='none';
  if(gear.leadGear){effDNA.lead=gear.leadGear;if(!/guitar|fender/.test(effDNA.lead))effDNA.gesture='plain';}
  if(gear.rhythmGear)effDNA.comp=gear.rhythmGear;
  let hand=4;
  const swing = compound?0:Number(effDNA.swing) || 0;
  // Continuous swing warp: microtiming across a beat cannot toggle a whole swing delay.
  function swingDelay(step8) {
    const phase = ((step8 % 2) + 2) % 2;
    return Math.round((1 - Math.abs(phase - 1)) * swing * TICKS_PER_EIGHTH * 0.5);
  }
  const ticksPerSec = (bpm / 60) * PERFORMANCE_PPQ;
  const eighthSec = 30 / bpm;
  // Signed microtiming is applied after the meter-aware swing warp.
  let speed19=1;
  function eventTick(ev, swung=true) {
    const offset = Number.isFinite(ev.offsetMs) ? Math.round(ev.offsetMs * ticksPerSec / 1000) : 0;
    const nominal = Math.round((cursorEighths + ev.step8*speed19) * TICKS_PER_EIGHTH);
    return Math.max(0, nominal + (swung && !ev.unswung ? Math.round(speed19*swingDelay(ev.step8)) : 0) + offset);
  }

  if(studio.style==='garage_punk_60s'){
    studio.amp=gear.amp||'auto';
    if(song.study==='fuzz')studio.duo=gear.session18;
    studio.garageCircuit=gear.garageCircuit||'reverse';
    studio.garageDepth=(gear.garageDepth??84)/100;
    studio.splitFuzz=['auto','fuzz'].includes(studio.amp);
  }
  const resolved = resolveSongInstruments(effDNA, profile.availablePresets || null);
  for(const [role,id] of [['lead',studio.splitFuzz&&(gear.leadGear||effDNA.lead)==='germanium_fuzz_guitar'?'clean_twang_guitar':gear.leadGear],['chords',gear.rhythmGear]])if(id){
    resolved[role]=resolveMelodicInstrument(id,role,profile.availablePresets,null);
    resolved.diagnostics=resolved.diagnostics.filter(d=>d.role!==role).concat(resolved[role].diagnostics);
  }
  resolved.allResolved=['lead','chords','bass','drums'].every(k=>resolved[k].resolved);
  const guitar=resolved.chords.program>=24&&resolved.chords.program<=31;
  const diagnostics = [...resolved.diagnostics];

  const sectionTimeline = [];
  let cursorEighths = 0;

  const guitarRows=[];
  const expressive=(gear.technique||studio.ensemble)&&gear.technique!=='classic'&&resolved.lead.program>=24&&resolved.lead.program<=31;
  const leadNotes = [];
  const leadCtrl = [];
  const responsesById=new Map(),intonation=[],trioCtrl=[];
  function responseNotes(id){
    if(!Object.hasOwn(responses,id))throw Error('Unknown response voice '+id);
    if(!responsesById.has(id))responsesById.set(id,[]);
    return responsesById.get(id);
  }
  const dropBass=modern&&effDNA.family==='metal'&&song.sections.some(s=>s.texture==='breakdown'&&s.bassEvents.some(e=>e.midi<28));
  const lowBass=dropBass||['sub_808_booming','drill_sliding_808','synth_arp_bass'].includes(effDNA.bass)?24:28;
  const chordsNotes = [];
  const chordsCtrl = [];
  const bassNotes = [];
  const bassCtrl = [];
  const drumNotes = [];
  const drumCtrl = [];

  const isLeadSlideInst = effDNA.lead === "pedal_steel_crying" || effDNA.lead === "resonator_biscuit_slide";
  const isBassSlideInst = effDNA.bass === "drill_sliding_808";
  const glideTicks = Math.max(12, Math.round(0.085 * ticksPerSec));

  function addMonophonicPitchGlide(ctrlList, channel, startTick, durTicks, fromSemitones) {
    const clampedFrom = clamp(fromSemitones, -PITCH_BEND_RANGE_SEMITONES, PITCH_BEND_RANGE_SEMITONES);
    if (Math.abs(clampedFrom) < 0.05) {
      ctrlList.push({ tick: startTick, order: 25, type: "pitchBend", channel, value: PITCH_BEND_CENTER });
      return;
    }
    const rampDur = Math.min(glideTicks, Math.max(12, Math.floor(durTicks * 0.45)));
    const steps = 6;
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const tick = startTick + Math.round(rampDur * u);
      const semi = clampedFrom * (1 - u);
      ctrlList.push({
        tick,
        order: s === 0 ? 25 : 26,
        type: "pitchBend",
        channel,
        value: s === steps ? PITCH_BEND_CENTER : semitonesToPitchBend(semi)
      });
    }
  }

  song.sections.forEach((source, secIdx) => {
    const sec=shapeParts(source,studio.ensemble);
    speed19=sec.tempo19?bpm/sec.tempo19:1;
    const secStartTick = Math.round(cursorEighths * TICKS_PER_EIGHTH);
    const secDurTicks = Math.round(sec.gridEighths * speed19 * TICKS_PER_EIGHTH);
    const secStartSec = cursorEighths * eighthSec;
    const secDurSec = sec.gridEighths * speed19 * eighthSec;

    sectionTimeline.push({
      ...(sec.tempo19?{bpm:sec.tempo19}:{}),index: secIdx,
      name: sec.name,
      key: sec.key,
      startTick: secStartTick,
      endTick: secStartTick + secDurTicks,
      startSec: secStartSec,
      endSec: secStartSec + secDurSec
    });

    // 1. LEAD (channel 0, monophonic with gestures & bounded pitch-bend glides)
    if (resolved.lead.resolved) {
      sec.leadEvents.forEach(ev => {
        const startTick = eventTick(ev);
        const durTicks = Math.max(24, Math.round(ev.duration8 * speed19 * TICKS_PER_EIGHTH));
        const vel = clamp(Math.round((ev.velocity || 0.25) * 340), 1, 127);

        if(launch){
          // A manual switch away from tenor replaces both articulations.
          const id=ev.responseVoice==='honk'&&
            (resolved.lead.program!==66||gear.library17==='base')?null:ev.responseVoice;
          const target=id?responseNotes(id):leadNotes;
          // Keep keyed entrances inside their section despite negative timing.
          const start=clamp(startTick,secStartTick,secStartTick+secDurTicks-1);
          const gate=Math.max(1,Math.round(durTicks*.88*(ev.gateFactor??1)));
          const carry=genreId==='rhythm_and_blues_original'&&id==='tenor'&&sec.key==='bridge'&&
            song.sections[secIdx+1]?.key==='chorus'?clamp(ev.carryBeats||0,0,1):0;
          const end=secStartTick+secDurTicks;
          const release=carry?end+Math.round(carry*TICKS_PER_EIGHTH*gear.beatUnit):Math.min(start+gate,end);
          target.push({...ev,sectionStart:secStartTick,startTick:start,endTick:release,
            pitch:ev.midi,velocity:vel,bendFrom:clamp(ev.bendFrom||0,-2,2),
            vibrato:clamp(ev.vibrato||0,0,.5),detune:clamp(ev.intonationCents||0,-50,50)/100});
          return;
        }
        if(modern&&Number.isFinite(ev.intonationCents))
          intonation.push({start:startTick,stop:startTick+durTicks,cents:clamp(ev.intonationCents,-50,50)});
        if(expressive){
          guitarRows.push({chord:sec.chords[Math.floor(ev.step8/sec.eighthsPerBar)],ev,start:startTick,duration:durTicks,velocity:vel,section:sec.key,end:secStartTick+secDurTicks});
        } else if (effDNA.gesture === "bluegrass_scruggs_roll" && ev.pick !== false && ev.duration8 >= 0.98) {
          const sub = Math.round(TICKS_PER_EIGHTH * 0.5);
          const gate = Math.max(16, Math.round(sub * 0.92));
          leadCtrl.push({ tick: startTick, order: 25, type: "pitchBend", channel: 0, value: PITCH_BEND_CENTER });
          leadNotes.push({ startTick, endTick: startTick + gate, pitch: ev.midi, velocity: vel });
          leadNotes.push({ startTick: startTick + sub, endTick: startTick + sub + gate, pitch: 65 + ((song.tonic + (Math.floor(ev.step8)%3===0?7:0) - 5 + 12)%12), velocity: clamp(Math.round(vel * 0.85), 1, 127) });
        } else if (effDNA.gesture === "surf_double_pick" && !ev.sustained && ev.pick !== false && ev.duration8 >= 0.98) {
          const half = Math.max(16, Math.round(durTicks * 0.5));
          const gate = Math.max(14, Math.round(half * 0.88));
          leadCtrl.push({ tick: startTick, order: 25, type: "pitchBend", channel: 0, value: PITCH_BEND_CENTER });
          leadNotes.push({ startTick, endTick: startTick + gate, pitch: ev.midi, velocity: vel });
          leadNotes.push({ startTick: startTick + half, endTick: startTick + half + gate, pitch: ev.midi, velocity: clamp(Math.round(vel * 0.86), 1, 127) });
        } else {
          const gate = Math.max(20, Math.round(durTicks * 0.88 * (ev.gateFactor ?? 1)));
          const hasLegatoSlide = Boolean((!modern||pitchFlexible(resolved.lead.program))&&(!gear.leadGear||resolved.lead.program>=24&&resolved.lead.program<=31)&&ev.legato && Number.isFinite(ev.prevMidi) && ev.prevMidi !== ev.midi);
          if (isLeadSlideInst && ev.slide !== false) {
            addMonophonicPitchGlide(leadCtrl, 0, startTick, gate, -2);
          } else if (hasLegatoSlide && ev.slide !== false) {
            addMonophonicPitchGlide(leadCtrl, 0, startTick, gate, ev.prevMidi - ev.midi);
          } else {
            leadCtrl.push({ tick: startTick, order: 25, type: "pitchBend", channel: 0, value: PITCH_BEND_CENTER });
          }
          leadNotes.push({ startTick, endTick: startTick + gate, pitch: ev.midi, velocity: vel });
          leadCtrl.push({ tick: startTick + gate, order: 21, type: "pitchBend", channel: 0, value: PITCH_BEND_CENTER });
        }
      });
    }

    // 2. CHORDS / COMPING (channel 1, alternating strum direction + strumMs spacing)
    if (resolved.chords.resolved) {
      sec.compEvents.forEach(ev => {
        const startTick = eventTick(ev);
        const durTicks = Math.max(24, Math.round(ev.duration8 * speed19 * TICKS_PER_EIGHTH));
        const gate = Math.max(20, Math.round(durTicks * (guitar&&ev.muted?.56:launch&&ev.targetVelocity!=null?1:.88)));
        if(launch&&ev.responseVoice==='oohsPad'){
          const begin=clamp(startTick,secStartTick,secStartTick+secDurTicks-1);
          backingTrio(ev,begin,Math.min(durTicks,secStartTick+secDurTicks-begin),ticksPerSec,
            responseNotes('oohsPad'),trioCtrl,responses.oohsPad.channel);
          return;
        }
        if(launch&&guitar&&ev.curl)chordCurl(chordsCtrl,1,startTick,gate,ev.curl);
        if(launch&&guitar&&ev.slideFrom)chordSlide(chordsCtrl,1,startTick,gate,ev.slideFrom,ev.slideMs,ticksPerSec);
        if(ev.swell){
          for(const [phase,value] of [[0,64],[.26,91],[.66,120],[.93,98],[1,127]])
            chordsCtrl.push({tick:startTick+Math.round(phase*gate),order:23,type:'cc',channel:1,controller:11,value});
        }
        let pitches=ev.chordMidis;
        if(guitar&&gear.fingering==='fretted'&&pitches.length>1){
          const shape=fretboard(pitches,hand);hand=shape.hand;pitches=shape.pitches;
        }
        if(pitches.length===1&&((studio.duo==='cuts5'&&resolved.chords.program===22)||(studio.duo==='cuts4'&&resolved.chords.program===66))){
          const scoop=(ev.step8%8===0||ev.step8%8===4)&&ev.duration8>=.69;
          addMonophonicPitchGlide(chordsCtrl,1,startTick,gate,scoop?(studio.duo==='cuts5'?-1.17:-.64):0);
        }
        const ordered = ev.upstroke ? pitches.slice().reverse() : pitches.slice();
        const strumTicks = Math.max(1, Math.round(((launch?(ev.strumMs??1):gear.rhythmGear?(guitar?Math.max(9,ev.strumMs||12):1):ev.strumMs||16) / 1000) * ticksPerSec));
        // SF2 velocity response is nonlinear. Full square-root compensation on
        // velocity over-attenuates triads and sevenths. Keep single notes intact.
        const density = Math.pow(Math.max(1, ordered.length), 0.30);
        const perVel = clamp(Math.round((ev.velocity || 0.16) * 460 / (ev.targetVelocity!=null?1:density)), 1, 127);

        ordered.forEach((m, idx) => {
          const brush=guitar?(.79+.08*((Math.round(ev.step8*2)+secIdx)%5)):1;
          const nStart = startTick + Math.round(idx * strumTicks*brush*(ev.muted?.7:1));
          chordsNotes.push({ startTick: nStart, endTick: nStart + gate, pitch: m, velocity: guitar?clamp(Math.round(perVel*(1-.065*idx)*(ev.muted?.89:1)),1,127):perVel });
        });
      });
    }

    // 3. BASS (channel 2, shared swing warp, bounded slides on legato/808)
    if (resolved.bass.resolved) {
      sec.bassEvents.forEach(ev => {
        const startTick = eventTick(ev);
        const durTicks = Math.max(24, Math.round(ev.duration8 * speed19 * TICKS_PER_EIGHTH));
        const gate = Math.max(20, Math.round(durTicks * (ev.gateFactor??(launch&&ev.targetVelocity!=null?1:.88))));
        const vel = clamp(Math.round((ev.velocity || 0.32) * 290), 1, 127);
        const hasLegatoSlide = Boolean(ev.legato && Number.isFinite(ev.prevMidi) && ev.prevMidi !== ev.midi);

        if (hasLegatoSlide || (isBassSlideInst && Number.isFinite(ev.prevMidi) && ev.prevMidi !== ev.midi)) {
          addMonophonicPitchGlide(bassCtrl, 2, startTick, gate, ev.prevMidi - ev.midi);
        } else {
          bassCtrl.push({ tick: startTick, order: 25, type: "pitchBend", channel: 2, value: PITCH_BEND_CENTER });
        }
        bassNotes.push({ startTick, endTick: startTick + gate, pitch: modern?Math.max(lowBass,ev.midi):ev.midi, velocity: vel });
        bassCtrl.push({ tick: startTick + gate, order: 21, type: "pitchBend", channel: 2, value: PITCH_BEND_CENTER });
      });
    }

    // 4. DRUMS (channel 9 / GM channel 10; silent for zero_kit_solo; no unknown->kick fallback)
    if (resolved.drums.resolved && !resolved.drums.silent) {
      sec.drumEvents.forEach(ev => {
        const gmNote = DRUM_HIT_MAP[ev.type];
        if (typeof gmNote !== "number") {
          diagnostics.push({
            severity: "warning",
            code: "UNRECOGNIZED_DRUM_HIT",
            role: "drums",
            hitType: ev.type,
            message: `Unrecognized drum hit type "${ev.type}" skipped (never substituted with kick).`
          });
          return;
        }
        const startTick = eventTick(ev);
        const vel = clamp(Math.round((ev.velocity || 0.28) * 240), 1, 127);
        const hitLen = launch&&ev.duration8?Math.round(ev.duration8*TICKS_PER_EIGHTH):ev.type==="guiro_long"?390:ev.type === "crash" || ev.type === "ride" ? 240 : 120;
        drumNotes.push({ startTick, endTick: startTick + hitLen, pitch: gmNote, velocity: vel });
      });
    }

    cursorEighths += sec.gridEighths*speed19;
  });

  let guitarInfo=null,responseGuitar;
  if(resolved.lead.program===21&&gear.primaryStyleId==="zydeco")accordion(leadNotes,leadCtrl,ticksPerSec);
  if(launch)guitarInfo=phraseBends(leadNotes,leadCtrl,0,ticksPerSec,resolved.lead.program,song);
  else{
    if(expressive)guitarInfo=guitarPlan(song,resolved,guitarRows,leadNotes,leadCtrl,ticksPerSec);
    performWinds(song,resolved,leadNotes,leadCtrl,ticksPerSec);
    if(pitchFlexible(resolved.lead.program))detuneLead(leadCtrl,intonation,leadNotes);
  }
  const endTick = Math.round(cursorEighths * TICKS_PER_EIGHTH);
  const musicalDurationSec = cursorEighths * eighthSec;

  const leadInit = resolved.lead.resolved ? buildTrackInitEvents(0, resolved.lead, true, 68) : [];
  const chordsInit = resolved.chords.resolved ? buildTrackInitEvents(1, resolved.chords, [22,66].includes(resolved.chords.program)&&["cuts4","cuts5"].includes(studio.duo), 56) : [];
  const bassInit = resolved.bass.resolved ? buildTrackInitEvents(2, resolved.bass, true, 64) : [];
  const drumsInit = (resolved.drums.resolved && !resolved.drums.silent) ? buildTrackInitEvents(9, resolved.drums, false, 64) : [];

  const leadTrack = finalizeNotesToEvents(leadNotes, 0, [...leadInit, ...leadCtrl], endTick);
  if(guitarInfo?.partners.length){
    const other=finalizeNotesToEvents(guitarInfo.partners,4,buildTrackInitEvents(4,resolved.lead,false,68),endTick);
    leadTrack.events.push(...other.events);
    leadTrack.events.sort((a,b)=>a.tick-b.tick||a.order-b.order);
    leadTrack.noteCount+=other.noteCount;
    leadTrack.trackEndTick=Math.max(leadTrack.trackEndTick,other.trackEndTick);
  }
  const chordsTrack = finalizeNotesToEvents(chordsNotes, 1, [...chordsInit, ...chordsCtrl], endTick);
  const bassTrack = finalizeNotesToEvents(bassNotes, 2, [...bassInit, ...bassCtrl], endTick);
  const drumsTrack = finalizeNotesToEvents(drumNotes, 9, [...drumsInit, ...drumCtrl], endTick);

  // Independent channels stay embedded in the matching SMF track. Audio
  // rendering separates them by channel, then sums to the same four stems.
  const channels=new Set();
  for(const [id,notes] of responsesById){
    const {channel,owner,instrument}=responses[id];
    if(channels.has(channel))throw Error('Conflicting response channels');
    channels.add(channel);
    const patch=resolveMelodicInstrument(instrument||specialistBanks[id][2],owner,profile.availablePresets,null);
    if(!patch.resolved)throw Error('Missing response preset for '+id);
    const controls=buildTrackInitEvents(channel,patch,id!=='oohsPad',owner==='lead'?68:56);
    if(id==='oohsPad'){
      for(const ev of controls)if(ev.type==='cc')ev.value=({7:110,91:58,11:45,10:64})[ev.controller]??ev.value;
      controls.push(...trioCtrl);
    }else{
      const hand=phraseBends(notes,controls,channel,ticksPerSec,patch.program,song);
      if(hand)responseGuitar=hand;
    }
    const extra=finalizeNotesToEvents(notes,channel,controls,endTick);
    const dest=owner==='lead'?leadTrack:chordsTrack;
    (dest.voices??=[]).push({id,channel,patch});
    dest.events.push(...extra.events);
    dest.events.sort((a,b)=>a.tick-b.tick||a.order-b.order);
    dest.noteCount+=extra.noteCount;
    dest.trackEndTick=Math.max(dest.trackEndTick,extra.trackEndTick);
  }
  const finalEndTick = Math.max(endTick, leadTrack.trackEndTick, chordsTrack.trackEndTick, bassTrack.trackEndTick, drumsTrack.trackEndTick);

  const performance = {
    guitar:guitarInfo, ...(responseGuitar?{responseGuitar}:{}), studio, ppq: PERFORMANCE_PPQ,
    tempo: bpm,
    meter: meterStr,
    meterNum: meter.num,
    meterDen: meter.den,
    meterDenPow: meter.denPow,
    room: effDNA.room || "none",
    sectionTimeline,
    endTick: finalEndTick,
    writtenEndTick: endTick,
    musicalDurationSec,
    resolvedPrograms: resolved,
    diagnostics,
    tracks: {
      lead:   { name: "Lead",   channel: 0, silent: !resolved.lead.resolved || leadTrack.noteCount === 0,     patch: resolved.lead,   events: leadTrack.events,   noteCount: leadTrack.noteCount },
      chords: { name: "Chords", channel: 1, silent: !resolved.chords.resolved || chordsTrack.noteCount === 0, patch: resolved.chords, events: chordsTrack.events, noteCount: chordsTrack.noteCount },
      bass:   { name: "Bass",   channel: 2, silent: !resolved.bass.resolved || bassTrack.noteCount === 0,     patch: resolved.bass,   events: bassTrack.events,   noteCount: bassTrack.noteCount },
      drums:  { name: "Drums",  channel: 9, silent: resolved.drums.silent || !resolved.drums.resolved || drumNotes.length === 0, patch: resolved.drums, events: drumsTrack.events, noteCount: drumsTrack.noteCount }
    }
  };
  performance.tracks.drums.separatePercussion=modern;
  if(modern){
    Object.assign(performance.tracks.bass,{boundedBass:true,dropBass});
    if(leadTrack.voices)performance.tracks.lead.voices=leadTrack.voices;
    if(chordsTrack.voices)performance.tracks.chords.voices=chordsTrack.voices;
  }
  // A schema-driven score carries the mix snapshot used to compose it. Apply
  // the same mix to audition, isolated stem rendering and Standard MIDI export.
  if (song.spec?.genreDNA && song.genreMix) {
    for (const [role, track] of Object.entries(performance.tracks)) {
      const mix = song.genreMix[role];
      if (!mix || track.silent) continue;
      const volume = clamp(Math.round(127 * 10 ** (mix.gainDb / 20)), 0, 127);
      const pan = clamp(Math.round(63.5 + mix.pan * 0.635), 0, 127);
      for (const event of track.events) {
        if (event.channel===responses.oohsPad.channel)continue;
        if (event.type === 'noteOn') event.velocity = clamp(event.velocity, ...mix.velocity);
        if (event.type === 'cc' && event.controller === 7) event.value = volume;
        if (event.type === 'cc' && event.controller === 10) event.value = pan;
      }
      track.patch.cc7 = volume;
    }
  }
  if(compound)performance.beatUnit=3;
  if(gear.soundMode){
    performance.routes=planBanks(gear,performance.tracks);
    const drums=performance.tracks.drums;
    if(usesPercussionLane(performance.routes.drums,drums)){
      drums.auxPatch=resolveDrumKit('surf_tom_ride',profile.availablePresets);
      if(!drums.auxPatch.resolved||drums.auxPatch.program!==0)throw Error('Missing GM hand percussion preset');
    }
    studio.mutedBass=gear.tempoBand && (gear.genreId||gear.primaryStyleId)==='surf_rock' && performance.routes.bass==='fingerYR';
    const surf=surfModes.has(studio.ensemble);
    const electric=surf&&studio.ensemble!=='acoustic'&&resolved.lead.program>=26&&resolved.lead.program<=31;
    const garage=(gear.genreId||gear.primaryStyleId)==='garage_punk_60s'&&resolved.lead.program>=26&&resolved.lead.program<=31;
    const auto=gear.soundMode==='auto';
    const tradition=sectionGear[effDNA.family];
    const pluggedIn=resolved.lead.program>=26&&resolved.lead.program<=31;
    const picked=auto&&pluggedIn&&!gear.leadGear&&tradition;
    const blend=Number(gear.springMix);
    studio.spring=gear.springSend==='off'?0:gear.springSend==='manual'&&Number.isFinite(blend)?clamp(blend,0,70)/100:
      surf?(electric?.36:studio.ensemble==='acoustic'?.07:0):picked?.spring??0;
    studio.dwell=Number.isFinite(gear.dwell)?clamp(gear.dwell,0,100):65;
    studio.tone=Number.isFinite(gear.tankTone)?clamp(gear.tankTone,0,100):70;
    studio.capture=['us','uk','off'].includes(gear.cabCapture)?gear.cabCapture:
      auto&&!gear.neuralAmp&&(studio.amp!=='direct')?(electric?'us':picked?.cab??(garage?'uk':'off')):'off';
    if(gear.cabinetImpulse)studio.capture='off';
    studio.bypassLeadAmp=!!gear.neuralAmp || performance.routes.lead==='dampedGain';
    if(performance.routes.lead==='b3'){
      studio.bypassLeadAmp=true;
      if(!gear.cabCapture||gear.cabCapture==='auto')studio.capture='off';
      if(!gear.springSend||gear.springSend==='auto')studio.spring=0;
    }
    if(launch){
      Object.assign(studio,{genreId,style:genreId,flavor:gear.flavor,neuralAmp:!!gear.neuralAmp});
      if(!gear.recording||gear.recording==='auto')studio.recording=clusterRooms[genreId];
      const chicago=genreId==='chicago_blues';
      const early=genreId==='rhythm_and_blues_original';
      if(!gear.amp||gear.amp==='auto'){
        studio.amp=chicago&&resolved.lead.program===22?'harp_tweed':'auto';
        if((chicago||early)&&auto&&!gear.neuralAmp&&pluggedIn&&!studio.bypassLeadAmp){
          studio.autoDeluxe=true;
          studio.bypassLeadAmp=true;
        }
      }
      if((!gear.cabCapture||gear.cabCapture==='auto')&&!gear.cabinetImpulse)
        studio.capture=auto&&(chicago||early)&&(resolved.lead.program===22||pluggedIn)&&studio.amp!=='direct'&&!gear.neuralAmp?'us':'off';
      if(!gear.springSend||gear.springSend==='auto')
        studio.spring=studio.recording==='doowop_hall_53'?.08:0;
    }
  }
  return performance;
}
