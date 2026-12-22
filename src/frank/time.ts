import {makeWords} from '../video/engine';
import aligned from './aligned.json';
/** Word timings. aligned.json is an estimate until the voiceover is recorded; replace the file and every shot re-times itself. */
export const W = makeWords(aligned as unknown as {words: unknown; duration: number});
