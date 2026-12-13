// The terms for the pictures and the sound – one source for the app, the server, the API and /mcp.
// The pictures follow what the site has always said (CC0). The sound is read by Shipholm's voice
// omni (OmniVoice), whose licence is non-commercial, so the recordings are CC BY-NC.
export const SITE_NAMN = 'Bildstöd för alla';
export const SITE_URL = 'https://bildstod.skolappar.org';

export const ROST_ATTRIBUTION =
  'Voice: OmniVoice (k2-fsa, CC BY-NC). Built with Higgs Materials licensed from Boson AI USA, Inc., ' +
  'Copyright Boson AI USA, Inc., All Rights Reserved and Meta Llama 3 licensed under the Meta Llama 3 ' +
  'Community License, Copyright Meta Platforms, Inc., All Rights Reserved.';

export const LICENS = {
  bild: {
    licens: 'CC0 1.0',
    url: 'https://creativecommons.org/publicdomain/zero/1.0/deed.sv',
    villkor: 'Fri att använda, ändra och dela – i skolan, hemma, i tryck, i andra appar och kommersiellt. Ingen namngivning krävs, men ange gärna källan.',
  },
  ljud: {
    licens: 'CC BY-NC',
    url: 'https://creativecommons.org/licenses/by-nc/4.0/deed.sv',
    villkor: 'Fritt för icke-kommersiellt bruk – i skolan, hemma och i föreningar – med namngivning. Rösten är OmniVoice, som inte får användas kommersiellt.',
    rost: ROST_ATTRIBUTION,
  },
  kod: { licens: 'MIT', url: 'https://opensource.org/license/mit' },
};

// The line to show beside a picture or a sound that is used somewhere else.
export const ATTRIBUTION = `Bild: ${SITE_NAMN} (bildstod.skolappar.org), CC0. Ljud: ${SITE_NAMN}, röst OmniVoice (k2-fsa), CC BY-NC.`;

export const licensSvar = () => ({ licens: LICENS, attribution: ATTRIBUTION });
