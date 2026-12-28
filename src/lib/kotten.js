// What Kotten says word for word, recorded (public/ljud/kotten/<id>.mp3, scripts/prat-ljud.mjs). Everything else it says is made as you talk.
export const REPLIKER = {
  hej: 'Hej! Jag heter Kotten. Vad ska hända i dag?',
  andra: 'Hej igen! Vill du ändra något i remsan?',
  letar: 'Okej! Jag letar bilder.',
  hordeinte: 'Jag hörde inte riktigt. Kan du säga det igen?',
  klar: 'Jag har letat fram bilder. Titta om de stämmer.',
  trott: 'Nu behöver jag vila en stund. Du kan skriva en remsa själv så länge.',
  fel: 'Oj, nu blev det fel. Kan du säga det igen?',
  oro: 'Tack för att du berättade. Det där ska du inte vara ensam med. Prata med en vuxen som du litar på. Du kan också ringa Bris. Numret är ett, ett, sex, ett, ett, ett.',
};
export const antalSteg = (s) => (s?.dagar || []).reduce((n, d) => n + d.poster.length, 0);
export const arFraga = (t) => /\?\s*$/.test(t || '');
