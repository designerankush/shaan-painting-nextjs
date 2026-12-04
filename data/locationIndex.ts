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

export function locationSlug(town: string) {
  return `painters-${town.toLowerCase().replace(/\s+/g, "-")}`;
}
