import { StatBar } from "@/components/StatBar/StatBar";
import { useThemedStyles } from "@/hooks/useThemedStyles";
import { PokemonStat } from "@/types/pokemon";
import { axes, point, polygon } from "@/utils/statChart";
import { useState } from "react";
import { Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import Svg, { Circle, Line, Polygon } from "react-native-svg";
import createStatsStyles from "./stats.styles";

type Props = {
  stats: PokemonStat[];
  color: string;
};

export default function StatsTab({ stats, color }: Props) {
  const styles = useThemedStyles(createStatsStyles);
  const { fontScale, width } = useWindowDimensions();
  const [valuesOnly, setValuesOnly] = useState(false);
  const values = axes.map(([name]) => stats.find((stat) => stat.name === name)?.value);
  const series = values.filter((v) => v !== undefined);
  const complete = series.length === axes.length && stats.length === axes.length;
  const total = series.reduce((sum, value) => sum + value, 0);
  const canChart = complete && fontScale <= 1.2 && width >= 315;
  const table = valuesOnly || !canChart;

  if (!stats.length) return <Text style={styles.empty}>Base stats unavailable.</Text>;
  const max = Math.max(10, Math.ceil(Math.max(...series) / 10) * 10);

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.summary}>
        <View accessible accessibilityLabel={complete ? "Base stat total " + total : "Base stats"}>
          <Text style={styles.title}>{complete ? "Base total" : "Base stats"}</Text>
          {complete && <Text style={styles.total}>{total}</Text>}
        </View>
        {canChart && (
          <View style={styles.switch}>
            {["Chart", "Values"].map((mode, i) => {
              const selected = table === (i === 1);
              return (
                <Pressable
                  key={mode}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setValuesOnly(i === 1)}
                  style={[styles.choice, selected && styles.active]}>
                  <Text style={[styles.choiceText, selected && styles.activeText]}>{mode}</Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>
      {table ? (
        stats.map(({ name, value }) => {
          const label = name === "hp" ? "HP" : name.replace(/-/g, " ");
          return (
            <View key={name} accessible accessibilityLabel={label + " " + value} style={styles.row}>
              <Text style={styles.name}>{label}</Text>
              <StatBar value={value} maxValue={255} color={color} />
              <Text style={styles.value}>{value}</Text>
            </View>
          );
        })
      ) : (
        <View style={styles.chart}>
          <View style={styles.plot}>
            <Svg width="100%" height="100%" viewBox="0 0 200 200" accessible={false}>
              {[1, 0.75, 0.5, 0.25].map((scale) => (
                <Polygon
                  key={scale}
                  points={polygon(
                    axes.map(() => scale),
                    1,
                  )}
                  stroke={styles.grid.color}
                  strokeWidth={1.4}
                  fill={color}
                  fillOpacity={0.045}
                />
              ))}
              {axes.map(([name], i) => {
                const { x, y } = point(i, 1);
                return (
                  <Line key={name} x1={100} y1={100} x2={x} y2={y} stroke={styles.grid.color} />
                );
              })}
              <Polygon
                points={polygon(series, max)}
                stroke={color}
                strokeWidth={3}
                fill={color}
                fillOpacity={0.42}
                strokeLinejoin="round"
              />
              {series.map((value, i) => {
                const { x, y } = point(i, value / max);
                return (
                  <Circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={5}
                    stroke={styles.value.color}
                    strokeWidth={2}
                    fill={color}
                  />
                );
              })}
            </Svg>
          </View>
          {axes.map(([name, label], i) => (
            <View
              key={name}
              accessible
              accessibilityLabel={name.replace(/-/g, " ") + " " + series[i]}
              style={[
                styles.axis,
                i === 0 || i === 3 ? styles.middle : i < 3 ? styles.right : styles.left,
                i === 0
                  ? { top: 0 }
                  : i === 3
                    ? { bottom: 0 }
                    : i === 1 || i === 5
                      ? { top: "23%" }
                      : { bottom: "23%" },
              ]}>
              <Text style={styles.caption}>{label}</Text>
              <Text style={styles.value}>{series[i]}</Text>
            </View>
          ))}
        </View>
      )}
      <Text style={styles.scale}>{table ? "Bar scale: 0 to 255" : "Outer ring: " + max}</Text>
    </ScrollView>
  );
}
