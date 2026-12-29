export const axes = [
  ["hp", "HP"],
  ["attack", "Attack"],
  ["defense", "Defense"],
  ["speed", "Speed"],
  ["special-defense", "Sp. Def"],
  ["special-attack", "Sp. Atk"],
];

export function point(i: number, fraction: number) {
  const angle = (i * Math.PI) / 3;
  const r = 96 * fraction;
  return { x: 100 + r * Math.sin(angle), y: 100 - r * Math.cos(angle) };
}

export function polygon(values: number[], max: number) {
  return values
    .map((v, i) => {
      const { x, y } = point(i, v / max);
      return x + "," + y;
    })
    .join(" ");
}
