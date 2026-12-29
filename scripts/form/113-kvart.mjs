// Quarter past and quarter to, every hour: the clocks of 88-klockan, the red hour hand a quarter after or before its hour.
import { klocka } from './88-klockan.mjs';

export const B = Object.fromEntries([...Array(12)].flatMap((_, i) => [[`kvart_over_${i + 1}`, klocka(i + 1.25, 3)], [`kvart_i_${i + 1}`, klocka(i + .75, 9)]]));
