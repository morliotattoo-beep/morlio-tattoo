// Genera la música y los efectos de sonido de la animación, solo con matemáticas.
// Uso: node scripts/generar-audio.mjs  → escribe WAVs en public/audio/
import {writeFileSync, mkdirSync} from 'node:fs';

const SR = 44100; // muestras por segundo
const OUT = new URL('../public/audio/', import.meta.url);
mkdirSync(OUT, {recursive: true});

// Generador aleatorio con semilla: el ruido sale igual en cada ejecución.
let seed = 12345;
const rand = () => {
	seed = (seed * 1664525 + 1013904223) >>> 0;
	return seed / 4294967296;
};
const noise = () => rand() * 2 - 1;
const TAU = Math.PI * 2;
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

// Guarda un WAV estéreo de 16 bits.
const writeWav = (name, L, R = L) => {
	let peak = 0;
	for (let i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
	const gain = peak > 0.98 ? 0.98 / peak : 1;
	const n = L.length;
	const buf = Buffer.alloc(44 + n * 4);
	buf.write('RIFF', 0);
	buf.writeUInt32LE(36 + n * 4, 4);
	buf.write('WAVEfmt ', 8);
	buf.writeUInt32LE(16, 16);
	buf.writeUInt16LE(1, 20);
	buf.writeUInt16LE(2, 22);
	buf.writeUInt32LE(SR, 24);
	buf.writeUInt32LE(SR * 4, 28);
	buf.writeUInt16LE(4, 32);
	buf.writeUInt16LE(16, 34);
	buf.write('data', 36);
	buf.writeUInt32LE(n * 4, 40);
	for (let i = 0; i < n; i++) {
		buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * gain)) * 32767), 44 + i * 4);
		buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * gain)) * 32767), 46 + i * 4);
	}
	writeFileSync(new URL(name, OUT), buf);
	console.log(`✔ ${name}  ${(n / SR).toFixed(3)} s`);
};

// Filtro pasa bajos simple (suaviza el sonido).
const lowpass = (x, cutoff) => {
	const y = new Float32Array(x.length);
	let prev = 0;
	for (let i = 0; i < x.length; i++) {
		const c = typeof cutoff === 'function' ? cutoff(i) : cutoff;
		const a = 1 - Math.exp((-TAU * c) / SR);
		prev += a * (x[i] - prev);
		y[i] = prev;
	}
	return y;
};

// Reverb sencilla: varios ecos que se apagan (da sensación de sala).
const reverb = (x, mix = 0.25, delays = [1557, 1617, 1491, 1422], fb = 0.78) => {
	const y = new Float32Array(x.length);
	for (const d of delays) {
		const line = new Float32Array(x.length);
		for (let i = 0; i < x.length; i++) {
			line[i] = x[i] + (i >= d ? line[i - d] * fb : 0);
			y[i] += line[i] / delays.length;
		}
	}
	const lp = lowpass(y, 3500);
	const out = new Float32Array(x.length);
	for (let i = 0; i < x.length; i++) out[i] = x[i] + lp[i] * mix;
	return out;
};

/* ───────────────────────── MÚSICA (10 s exactos) ───────────────────────── */
const DUR = 10;
const N = SR * DUR;
const BPM = 120;
const BEAT = 60 / BPM; // 0,5 s = 15 cuadros a 30 fps

const L = new Float32Array(N);
const Rr = new Float32Array(N);
const add = (buf, start, data, gain = 1) => {
	const s = Math.round(start * SR);
	for (let i = 0; i < data.length && s + i < N; i++) buf[s + i] += data[i] * gain;
};

// 1) Colchón grave (drone) en La menor: La1 + Mi2, con una leve ondulación.
{
	const pad = new Float32Array(N);
	const notes = [midi(33), midi(40), midi(45)];
	for (let i = 0; i < N; i++) {
		const t = i / SR;
		let v = 0;
		notes.forEach((f, k) => {
			v += Math.sin(TAU * f * t + Math.sin(TAU * 0.3 * t) * 0.4) * (k === 0 ? 0.5 : 0.25);
			v += Math.sin(TAU * f * 2.003 * t) * 0.06;
		});
		const fadeIn = Math.min(1, t / 1.2);
		const fadeOut = Math.min(1, (DUR - t) / 1.5);
		pad[i] = v * 0.22 * fadeIn * fadeOut;
	}
	const padF = lowpass(pad, 600);
	for (let i = 0; i < N; i++) {
		L[i] += padF[i];
		Rr[i] += padF[i];
	}
}

// 2) Bombo suave en cada pulso (desde el segundo 2 se hace más presente).
const kick = (() => {
	const len = Math.round(SR * 0.35);
	const k = new Float32Array(len);
	let ph = 0;
	for (let i = 0; i < len; i++) {
		const t = i / SR;
		const f = 45 + 90 * Math.exp(-t * 30);
		ph += (TAU * f) / SR;
		k[i] = Math.sin(ph) * Math.exp(-t * 9);
	}
	return k;
})();
for (let b = 0; b < DUR / BEAT; b++) {
	const t = b * BEAT;
	if (t >= 9.5) continue;
	const g = t < 2 ? (b % 2 === 0 ? 0.35 : 0) : 0.55;
	add(L, t, kick, g);
	add(Rr, t, kick, g);
}

// 3) Platillo muy bajo a contratiempo (ruido filtrado agudo).
const hat = (() => {
	const len = Math.round(SR * 0.06);
	const h = new Float32Array(len);
	let p = 0;
	for (let i = 0; i < len; i++) {
		const n = noise();
		h[i] = (n - p) * Math.exp((-i / SR) * 70);
		p = n;
	}
	return h;
})();
for (let b = 0; b < DUR / BEAT; b++) {
	const t = b * BEAT + BEAT / 2;
	if (t < 2 || t > 9) continue;
	add(L, t, hat, 0.07);
	add(Rr, t + 0.004, hat, 0.05);
}

// 4) Arpegio pulsado (tipo guitarra/kalimba oscura), notas en La menor.
const pluck = (f, len = 0.9) => {
	const n = Math.round(SR * len);
	const out = new Float32Array(n);
	for (let i = 0; i < n; i++) {
		const t = i / SR;
		const env = Math.exp(-t * 4.5) * Math.min(1, t * 400);
		out[i] =
			(Math.sin(TAU * f * t) * 0.6 +
				Math.sin(TAU * f * 2 * t) * 0.25 * Math.exp(-t * 6) +
				Math.sin(TAU * f * 3 * t) * 0.1 * Math.exp(-t * 10)) *
			env;
	}
	return out;
};
// Progresión: Am – F – C – G – Am (un compás de 2 s cada uno), corcheas.
const chords = [
	[57, 60, 64, 69],
	[53, 57, 60, 65],
	[48, 55, 60, 64],
	[55, 59, 62, 67],
];
const arpL = new Float32Array(N);
const arpR = new Float32Array(N);
for (let bar = 0; bar < 4; bar++) {
	const ch = chords[bar];
	const pattern = [0, 2, 1, 3, 2, 1, 3, 2];
	for (let s = 0; s < 8; s++) {
		const t = bar * 2 + s * (BEAT / 2) * 1 + (s >= 4 ? 0 : 0);
		const note = ch[pattern[s]] + (s === 3 || s === 6 ? 12 : 0);
		const g = bar === 0 ? 0.12 + s * 0.015 : 0.2;
		const p = pluck(midi(note), 0.9);
		add(arpL, t * 1, p, g * (s % 2 ? 0.7 : 1));
		add(arpR, t * 1 + 0.012, p, g * (s % 2 ? 1 : 0.7));
	}
}
// Acorde final de La menor que se apaga justo en 10 s.
for (const [k, n] of [45, 57, 60, 64, 69].entries()) {
	const p = pluck(midi(n), 2);
	add(arpL, 8 + k * 0.03, p, 0.22);
	add(arpR, 8 + k * 0.03 + 0.01, p, 0.22);
}
const arpLr = reverb(arpL, 0.5);
const arpRr = reverb(arpR, 0.5, [1601, 1559, 1453, 1381]);
for (let i = 0; i < N; i++) {
	L[i] += arpLr[i];
	Rr[i] += arpRr[i];
}

// Fundido final de 0,4 s para terminar en silencio exacto a los 10 s.
for (let i = 0; i < N; i++) {
	const t = i / SR;
	const f = Math.min(1, (DUR - t) / 0.4);
	L[i] *= f * 0.8;
	Rr[i] *= f * 0.8;
}
writeWav('musica.wav', L, Rr);

/* ───────────────────────── EFECTOS DE SONIDO ───────────────────────── */

// Zumbido de máquina de tatuar: motor (~110 Hz) con golpeteo de aguja y ruido metálico.
const buzz = (len) => {
	const n = Math.round(SR * len);
	const out = new Float32Array(n);
	for (let i = 0; i < n; i++) {
		const t = i / SR;
		const motor = 2 * ((t * 110) % 1) - 1; // onda diente de sierra
		const needle = Math.pow(Math.max(0, Math.sin(TAU * 110 * t)), 8); // golpeteo
		const env = Math.min(1, t / 0.05) * Math.min(1, (len - t) / 0.12);
		out[i] = (motor * 0.25 + needle * 0.5 + noise() * 0.12 * needle) * env;
	}
	return lowpass(out, 2600);
};
writeWav('sfx-maquina.wav', buzz(1.3));
writeWav('sfx-maquina-corta.wav', buzz(0.6));

// Golpe: grave + click, como un sello sobre papel.
const hit = (deep = false) => {
	const len = deep ? 1.4 : 0.5;
	const n = Math.round(SR * len);
	const out = new Float32Array(n);
	let ph = 0;
	for (let i = 0; i < n; i++) {
		const t = i / SR;
		const f = (deep ? 38 : 55) + (deep ? 110 : 140) * Math.exp(-t * 25);
		ph += (TAU * f) / SR;
		out[i] = Math.sin(ph) * Math.exp(-t * (deep ? 3.2 : 11)) * 0.9 + noise() * Math.exp(-t * 60) * 0.35;
	}
	return deep ? reverb(lowpass(out, 1800), 0.6) : lowpass(out, 3000);
};
writeWav('sfx-golpe.wav', hit(false));
writeWav('sfx-golpe-grave.wav', hit(true));

// Whoosh: ruido con un filtro que sube y baja, y un paneo de izquierda a derecha.
{
	const len = 0.55;
	const n = Math.round(SR * len);
	const raw = new Float32Array(n);
	for (let i = 0; i < n; i++) raw[i] = noise();
	const f = lowpass(raw, (i) => 300 + 3500 * Math.sin((Math.PI * i) / n));
	const wl = new Float32Array(n);
	const wr = new Float32Array(n);
	for (let i = 0; i < n; i++) {
		const x = i / n;
		const env = Math.pow(Math.sin(Math.PI * Math.pow(x, 0.8)), 2);
		wl[i] = f[i] * env * (1 - x * 0.7);
		wr[i] = f[i] * env * (0.3 + x * 0.7);
	}
	writeWav('sfx-whoosh.wav', wl, wr);
}

// Tic: click seco y corto para cada foto.
{
	const n = Math.round(SR * 0.12);
	const out = new Float32Array(n);
	for (let i = 0; i < n; i++) {
		const t = i / SR;
		out[i] = (Math.sin(TAU * 1800 * t) * 0.5 + noise() * 0.5) * Math.exp(-t * 80);
	}
	writeWav('sfx-tic.wav', lowpass(out, 6000));
}
