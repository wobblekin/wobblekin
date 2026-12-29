/** Drawings that have a furry body of their own. */
export const PETS = ['cat'] as const;
export type PetId = (typeof PETS)[number];
export const petOf = (id: string) => PETS.find((p) => p === id);
