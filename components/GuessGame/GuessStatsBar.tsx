import { Text, View, useWindowDimensions } from "react-native";
import { styles } from "./GuessGame.styles";

interface GuessStatsBarProps {
  score: number;
  streak: number;
  record: number;
  bestStreak: number;
}

export function GuessStatsBar({ record, score, streak, bestStreak }: GuessStatsBarProps) {
  const { width, fontScale } = useWindowDimensions();
  const compact = width < 350;
  const wrap = fontScale > 1.25;
  const stats = [
    { label: "Score", value: score, color: "#ffe078" },
    { label: "Streak", value: streak, color: "#79f0e6" },
    { label: "Record", value: record, color: "#ffffff" },
    { label: "Best streak", value: bestStreak, color: "#ffffff" },
  ];
  return (
    <View style={[styles.board, compact && { paddingVertical: 10, rowGap: 6 }]}>
      {stats.map(({ label, value, color }, index) => (
        <View
          key={label}
          accessible
          accessibilityLabel={label + ": " + value}
          style={[
            styles.counter,
            wrap && { flexBasis: "49%" },
            index % (wrap ? 2 : 4) !== 0 && styles.rule,
          ]}>
          <Text style={[styles.digits, { color }]}>{String(value).padStart(2, "0")}</Text>
          <Text style={[styles.caption, compact && { fontSize: 11 }]}>{label}</Text>
        </View>
      ))}
    </View>
  );
}
