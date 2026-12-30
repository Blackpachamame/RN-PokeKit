import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";
import Svg, { Circle, Ellipse, G, Path } from "react-native-svg";

export function Landscape({ dark }: { dark: boolean }) {
  const sky = dark ? "#192555" : "#68c6f4";
  const cloud = dark ? "#676eba" : "#fffcf0";
  const ridge = dark ? "#464e9b" : "#73bad6";
  const hills = dark ? "#304e75" : "#479e94";
  const field = dark ? "#246563" : "#9adb71";

  return (
    <LinearGradient colors={[sky, dark ? "#c6a6ed" : "#fff7ca"]} style={styles.scene}>
      <Svg width="100%" height="100%" viewBox="0 0 360 270" preserveAspectRatio="none">
        {dark ? (
          <Path d="M205 10 A28 28 0 1 1 171 48 A26 26 0 0 0 205 10Z" fill="#fffbd5" />
        ) : (
          <>
            <Circle cx="255" cy="78" r="62" fill="#fffde8" opacity=".23" />
            <Circle cx="255" cy="78" r="47" fill="#fffbd5" />
          </>
        )}
        <G fill={cloud}>
          <Path d="M-5 61 Q12 44 34 51 C42 19 83 21 89 49 Q111 48 122 61Z" />
          <Path d="M115 79 Q128 70 143 71 Q151 50 171 69 Q189 66 201 79Z" />
          <Path d="M276 50 Q293 38 304 41 Q319 14 339 35 Q355 29 365 33 L365 50Z" />
          <Path d="M64 85 h40 q-6 -8 -14 -6 q-12 -9 -26 6" />
        </G>
        <Path
          d="M0 115 L31 87 L70 122 L114 90 L151 124 L202 92 L235 113 L290 76 L361 111 V220 H0Z"
          fill={ridge}
        />
        <Path d="M0 131 Q30 108 69 129 T160 123 T260 142 L360 99 V200 H0Z" fill={hills} />
        <Path d="M0 154 Q78 136 177 158 Q266 178 360 127 V270 H0Z" fill={field} />
        <G fill="#1c594d" opacity=".28">
          <Ellipse cx="80" cy="179" rx="53" ry="7" />
          <Ellipse cx="184" cy="183" rx="60" ry="9" />
          <Ellipse cx="284" cy="178" rx="45" ry="7" />
        </G>
        <G fill={dark ? "#183743" : "#24735c"}>
          <Path d="M0 142 L18 113 l-7 22 18 -10 -13 24 17 -7 5 15 23 7 -61 22Z M360 107 l-27 9 15 3 -15 11 13 -3 -19 21 33 19Z" />
          <Path d="M0 193 Q25 162 49 192 Q74 186 96 205 Q233 221 290 190 Q311 176 327 190 Q339 168 360 167 V270 H0Z" />
        </G>
        <Path
          d="M0 175 l17 19 -3 -29 15 20 16 -6 -6 18 30 7 M296 193 l14 -21 5 14 22 -21 -4 13 27 -29 V271 H0 V204Z"
          fill="#104337"
        />
        <Path
          d="M25 155 q-9 -11 -19 -5 7 10 19 5 M330 67 q14 -17 21 -9 -4 12 -21 9 M130 37 q-15 1 -16 -9 15 -1 16 9"
          fill={dark ? "#8ad4ba" : "#327962"}
        />
        {!dark && (
          <Path
            d="M212 25 q6 0 9 5 2 -7 10 -8 M190 37 q4 1 6 4 3 -5 7 -4"
            fill="none"
            stroke="#36527c"
            strokeWidth="2"
            strokeLinecap="round"
          />
        )}
      </Svg>
      <LinearGradient
        style={StyleSheet.absoluteFill}
        colors={["transparent", "#072c2c33", "#042529f5"]}
        locations={[0.5, 0.7, 1]}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  scene: {
    position: "absolute",
    top: -1,
    left: -1,
    bottom: -1,
    right: -1,
    // En web se componen las capas antes de recortar las esquinas redondeadas.
    backfaceVisibility: "hidden",
  },
});
