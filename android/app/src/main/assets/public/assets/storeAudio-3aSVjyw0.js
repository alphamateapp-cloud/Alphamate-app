// src/utils/storeAudio.ts
/**
* Pure Web Audio API Sound Effects for Store Experience
* Works on all modern browsers without loading external MP3 files.
*/
var audioCtx = null;
function getAudioContext() {
	if (typeof window === "undefined") return null;
	if (!audioCtx) {
		const AudioContextClass = window.AudioContext || window.webkitAudioContext;
		if (AudioContextClass) audioCtx = new AudioContextClass();
	}
	if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
	return audioCtx;
}
function playStoreAudio(type) {
	try {
		const ctx = getAudioContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		if (type === "coin") {
			const osc1 = ctx.createOscillator();
			const osc2 = ctx.createOscillator();
			const gain = ctx.createGain();
			osc1.type = "sine";
			osc2.type = "triangle";
			osc1.frequency.setValueAtTime(987.77, now);
			osc1.frequency.setValueAtTime(1318.51, now + .08);
			osc2.frequency.setValueAtTime(1975.53, now);
			osc2.frequency.setValueAtTime(2637.02, now + .08);
			gain.gain.setValueAtTime(.2, now);
			gain.gain.exponentialRampToValueAtTime(.001, now + .35);
			osc1.connect(gain);
			osc2.connect(gain);
			gain.connect(ctx.destination);
			osc1.start(now);
			osc2.start(now);
			osc1.stop(now + .35);
			osc2.stop(now + .35);
		} else if (type === "engine") {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sawtooth";
			osc.frequency.setValueAtTime(90, now);
			osc.frequency.exponentialRampToValueAtTime(320, now + .25);
			osc.frequency.exponentialRampToValueAtTime(180, now + .55);
			osc.frequency.exponentialRampToValueAtTime(450, now + .85);
			gain.gain.setValueAtTime(.18, now);
			gain.gain.exponentialRampToValueAtTime(.001, now + 1.1);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now);
			osc.stop(now + 1.1);
		} else if (type === "fanfare") [
			523.25,
			659.25,
			783.99,
			1046.5
		].forEach((freq, idx) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "triangle";
			osc.frequency.setValueAtTime(freq, now + idx * .1);
			gain.gain.setValueAtTime(0, now + idx * .1);
			gain.gain.linearRampToValueAtTime(.2, now + idx * .1 + .02);
			gain.gain.exponentialRampToValueAtTime(.001, now + idx * .1 + .4);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now + idx * .1);
			osc.stop(now + idx * .1 + .45);
		});
		else if (type === "chime") [
			1046.5,
			1318.5,
			1567.98,
			2093
		].forEach((freq, idx) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(freq, now + idx * .06);
			gain.gain.setValueAtTime(.15, now + idx * .06);
			gain.gain.exponentialRampToValueAtTime(.001, now + idx * .06 + .35);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now + idx * .06);
			osc.stop(now + idx * .06 + .4);
		});
		else if (type === "dragon") {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sawtooth";
			osc.frequency.setValueAtTime(140, now);
			osc.frequency.linearRampToValueAtTime(70, now + .4);
			osc.frequency.linearRampToValueAtTime(50, now + .9);
			gain.gain.setValueAtTime(.22, now);
			gain.gain.exponentialRampToValueAtTime(.001, now + 1);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now);
			osc.stop(now + 1);
		} else if (type === "equip") {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(659.25, now);
			osc.frequency.setValueAtTime(880, now + .05);
			gain.gain.setValueAtTime(.18, now);
			gain.gain.exponentialRampToValueAtTime(.001, now + .2);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now);
			osc.stop(now + .2);
		}
	} catch (err) {}
}
var activeMusicOscs = [];
var activeMusicGains = [];
function stopMusicSnippet() {
	try {
		activeMusicOscs.forEach((o) => {
			try {
				o.stop();
				o.disconnect();
			} catch {}
		});
		activeMusicGains.forEach((g) => {
			try {
				g.disconnect();
			} catch {}
		});
		activeMusicOscs = [];
		activeMusicGains = [];
	} catch {}
}
function playMusicSnippet(trackType = "vibe") {
	try {
		stopMusicSnippet();
		const ctx = getAudioContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		[
			{
				f: 440,
				d: .35,
				t: 0
			},
			{
				f: 554.37,
				d: .35,
				t: .25
			},
			{
				f: 659.25,
				d: .35,
				t: .5
			},
			{
				f: 880,
				d: .6,
				t: .75
			},
			{
				f: 783.99,
				d: .4,
				t: 1.25
			},
			{
				f: 659.25,
				d: .5,
				t: 1.6
			},
			{
				f: 587.33,
				d: .7,
				t: 2
			}
		].forEach((note) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = trackType === "acoustic" ? "triangle" : "sine";
			osc.frequency.setValueAtTime(note.f, now + note.t);
			gain.gain.setValueAtTime(0, now + note.t);
			gain.gain.linearRampToValueAtTime(.18, now + note.t + .03);
			gain.gain.exponentialRampToValueAtTime(.001, now + note.t + note.d);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now + note.t);
			osc.stop(now + note.t + note.d);
			activeMusicOscs.push(osc);
			activeMusicGains.push(gain);
		});
	} catch (e) {}
}
export { playStoreAudio as n, stopMusicSnippet as r, playMusicSnippet as t };
