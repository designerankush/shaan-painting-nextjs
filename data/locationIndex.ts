export const locationTowns = [
  "Traralgon",
  "Morwell",
  "Moe",
  "Warragul",
  "Mirboo North",
  "Inverloch",
  "Drouin",
  "Willow Grove",
  "Churchill",
  "Hazelwood",
  "Sale",
  "Leongatha"
];

export function locationSlug(town: string): string {
  return town
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
}
