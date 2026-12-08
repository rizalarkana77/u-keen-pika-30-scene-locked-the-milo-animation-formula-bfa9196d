// Scene-Locked: The Milo Animation Formula. One paste-verbatim lock
// holds cat, look and sound steady; only the [SCENE] slot changes.
// Revised to fit the 1-1000 character gate without losing the locks,
// settings, five scenes, sound bed or QC reject rule.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "LOCK (verbatim; swap [SCENE] only): 'Milo, round orange tabby, cream muzzle/belly/paws, 3 forehead stripes, nicked left ear, amber eyes, teal collar, brass bell; gouache 2D, teal night, amber lantern glow, fine rain, 16:9, push-in, no text.' Neg: extra limbs, new markings.",
  "TEMPLATE: [LOCK]+[SCENE place+action]+'prior last frame first; same rain, 2Hz flicker, chime/cut.'",
  "WORKFLOW: 1 Cat+lantern sheets (views), seed 7701. 2 Keyframe/scene->Kling/Runway i2v 5s, 24fps, motion 3/10, character-ref 0.8. 3 Reject/regenerate drift (stripes/ear/collar/size); upscale, teal/amber grade, grain 5%. 4 Sound: rain -18dB, lantern hum 220Hz -30dB, piano 3 notes/scene, no dialogue; same meow S2+S5.",
  "SCENES: S1 wet street: shakes dry, finds lantern. S2 puddled alley: noses it, bell+meow, faint glow. S3 rooftops: carries it, rain thins. S4 windy bridge: shields flame, glow steadies. S5 dawn doorstep: amber halo, curls round it, rain stops, chime+meow. QC: 3 frames=same cat/rain/palette or rerun it.",
].join("\n");

const chars = [...entry].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
if (entry.trim() !== entry || entry.trim().length === 0) {
  throw new Error("entry must be trimmed and non-empty");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
