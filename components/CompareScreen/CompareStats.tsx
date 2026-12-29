import { ComparePokemon } from "@/hooks/useCompare";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { useState } from "react";
import { Pressable, Text, View, useWindowDimensions } from "react-native";
import Svg, { Circle, Line, Polygon, Rect } from "react-native-svg";
import { createStyles, useSides } from "./CompareScreen.styles";

const axes = [
  ["hp", "HP"],
  ["attack", "Attack"],
  ["defense", "Defense"],
  ["speed", "Speed"],
  ["special-defense", "Sp. Def"],
  ["special-attack", "Sp. Atk"],
];

function point(i: number, fraction: number) {
  const angle = (i * Math.PI) / 3;
  const r = 96 * fraction;
  return { x: 100 + r * Math.sin(angle), y: 100 - r * Math.cos(angle) };
}

function polygon(values: number[], max: number) {
  return values
    .map((v, i) => {
      const { x, y } = point(i, v / max);
      return x + "," + y;
    })
    .join(" ");
}

function getValues(pokemon: ComparePokemon) {
  return axes.map(([name]) => pokemon.stats.find((stat) => stat.name === name)?.value);
}

interface CompareStatsProps {
  pokemonA: ComparePokemon;
  pokemonB: ComparePokemon;
}

export function CompareStats({ pokemonA, pokemonB }: CompareStatsProps) {
  const colors = useThemeColors();
  const styles = createStyles(colors);
  const sides = useSides();
  const { width, fontScale } = useWindowDimensions();
  const [table, setTable] = useState(false);
  const a = getValues(pokemonA);
  const b = getValues(pokemonB);

  if (a.includes(undefined) || b.includes(undefined)) {
    return (
      <Text style={styles.hint}>Base stats unavailable. Select the Pokémon again to retry.</Text>
    );
  }

  const series = [a, b].map((values) => values.filter((value) => value !== undefined));
  // Escala común para los doce valores, redondeada al múltiplo de 10 superior.
  const max = Math.max(10, Math.ceil(Math.max(...series.flat()) / 10) * 10);
  const largeText = fontScale > 1.2 || width < 315;
  const showTable = table || largeText;

  return (
    <View>
      <View style={[styles.summary, { flexWrap: "wrap" }]}>
        <Text accessibilityRole="header" style={[styles.heading, { flex: 1, marginVertical: 0 }]}>
          Base stats
        </Text>
        {!largeText && (
          <View style={styles.switch}>
            {["Chart", "Values"].map((mode, i) => (
              <Pressable
                key={mode}
                accessibilityRole="button"
                accessibilityState={{ selected: Number(table) === i }}
                onPress={() => setTable(i === 1)}
                style={[
                  styles.switchButton,
                  Number(table) === i && { backgroundColor: colors.text },
                ]}>
                <Text
                  style={[
                    styles.link,
                    { color: Number(table) === i ? colors.background : colors.text },
                  ]}>
                  {mode}
                </Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>
      <View style={[styles.row, { marginVertical: 10 }]}>
        {[pokemonA, pokemonB].map((pokemon, side) => (
          <View key={side} style={[styles.legend, side === 1 && { justifyContent: "flex-end" }]}>
            <View
              style={{
                flexShrink: 0,
                width: 10,
                height: 10,
                borderRadius: side === 0 ? 5 : 1,
                backgroundColor: sides[side].color,
              }}
            />
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              accessibilityLabel={pokemon.name}
              style={styles.legendName}>
              {pokemon.name}
            </Text>
          </View>
        ))}
      </View>

      {showTable ? (
        axes.map(([key, label], i) => (
          <View
            key={key}
            accessible
            accessibilityLabel={
              label + ", " + pokemonA.name + " " + a[i] + ", " + pokemonB.name + " " + b[i]
            }
            style={styles.tableRow}>
            <Text style={[styles.score, { color: sides[0].color, width: 40 }]}>{a[i]}</Text>
            <View style={[styles.track, { alignItems: "flex-end" }]}>
              <View
                style={[
                  styles.bar,
                  { width: `${(100 * series[0][i]) / max}%`, backgroundColor: sides[0].color },
                ]}
              />
            </View>
            <Text style={[styles.stat, { width: "31%" }]}>{label}</Text>
            <View style={styles.track}>
              <View
                style={[
                  styles.bar,
                  { width: `${(100 * series[1][i]) / max}%`, backgroundColor: sides[1].color },
                ]}
              />
            </View>
            <Text style={[styles.score, { color: sides[1].color, width: 40, textAlign: "right" }]}>
              {b[i]}
            </Text>
          </View>
        ))
      ) : (
        <View style={styles.chart}>
          <View style={{ width: "57%", aspectRatio: 1, alignSelf: "center", marginVertical: 41 }}>
            <Svg
              width="100%"
              height="100%"
              viewBox="0 0 200 200"
              accessible={false}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants">
              {[1, 0.75, 0.5, 0.25].map((scale) => (
                <Polygon
                  key={scale}
                  points={polygon(
                    axes.map(() => scale),
                    1,
                  )}
                  stroke={colors.border}
                  strokeWidth={1.2}
                  fill={colors.text}
                  fillOpacity={0.025}
                />
              ))}
              {axes.map(([name], i) => {
                const { x, y } = point(i, 1);
                return <Line key={name} x1={100} y1={100} x2={x} y2={y} stroke={colors.border} />;
              })}
              {series.map((values, side) => (
                <Polygon
                  key={side}
                  points={polygon(values, max)}
                  stroke={sides[side].color}
                  strokeWidth={2.6}
                  strokeLinejoin="round"
                  strokeDasharray={side ? "5 3" : undefined}
                  fill={sides[side].color}
                  fillOpacity={0.23}
                />
              ))}
              {series.map((values, side) =>
                values.map((value, i) => {
                  const { x, y } = point(i, value / max);
                  return side === 0 ? (
                    <Circle key={i} cx={x} cy={y} r={3.8} fill={sides[0].color} />
                  ) : (
                    <Rect
                      key={i}
                      x={x - 3.5}
                      y={y - 3.5}
                      width={7}
                      height={7}
                      fill={sides[1].color}
                      stroke={colors.background}
                      strokeWidth={1.2}
                    />
                  );
                }),
              )}
            </Svg>
          </View>
          {axes.map(([name, label], i) => {
            const top = i === 0,
              bottom = i === 3;
            const upper = i === 1 || i === 5;
            return (
              <View
                key={name}
                accessible
                accessibilityLabel={
                  label + ", " + pokemonA.name + " " + a[i] + ", " + pokemonB.name + " " + b[i]
                }
                style={[
                  styles.axis,
                  top || bottom ? { alignSelf: "center" } : i < 3 ? { right: 0 } : { left: 0 },
                  top
                    ? { top: 0 }
                    : bottom
                      ? { bottom: 0 }
                      : upper
                        ? { top: "23%" }
                        : { bottom: "23%" },
                ]}>
                <Text style={styles.stat}>{label}</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 5,
                    flexWrap: "wrap",
                    justifyContent: "center",
                  }}>
                  <Text style={[styles.score, { color: sides[0].color }]}>{a[i]}</Text>
                  <Text style={{ color: colors.textSecondary }}>/</Text>
                  <Text style={[styles.score, { color: sides[1].color }]}>{b[i]}</Text>
                </View>
              </View>
            );
          })}
        </View>
      )}
      <View
        style={[
          styles.row,
          {
            marginBottom: 20,
            marginTop: 8,
            padding: 14,
            backgroundColor: colors.backgroundTertiary,
            borderRadius: 14,
          },
        ]}>
        <Text style={[styles.total, { color: sides[0].color }]}>
          {series[0].reduce((sum, v) => sum + v, 0)}
        </Text>
        <Text style={[styles.stat, { flex: 1 }]}>Total base stats</Text>
        <Text style={[styles.total, { color: sides[1].color }]}>
          {series[1].reduce((sum, v) => sum + v, 0)}
        </Text>
      </View>
    </View>
  );
}
