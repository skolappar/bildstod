// The library's categories and the names people see. Shared by the app, the server and /mcp.
export const KATEGORIER = [
  ['skola', 'Skola & ämnen'], ['vardag', 'Vardag & rutiner'], ['instruktioner', 'Instruktioner'],
  ['kommunikation', 'Kommunikation'], ['behov', 'Behov'], ['kanslor', 'Känslor'], ['socialt', 'Socialt'],
  ['manniskor', 'Människor'], ['kroppen', 'Kroppen'], ['platser', 'Platser'], ['trafik', 'Trafik & resor'],
  ['mat', 'Mat & dryck'], ['foremal', 'Föremål'], ['teknik', 'Teknik'], ['fritid', 'Fritid & lek'],
  ['djur', 'Djur'], ['natur', 'Natur'], ['vader', 'Väder'], ['tid', 'Tid'], ['hogtider', 'Högtider'],
  ['farg', 'Färger'], ['former', 'Former'],
];
export const kategoriNamn = (id) => KATEGORIER.find(([k]) => k === id)?.[1] || id;
