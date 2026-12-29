import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";
import Svg, { Circle, Ellipse, G, Path } from "react-native-svg";

const stars = [
  [23, 92, 2],
  [35, 30, 1.4],
  [48, 143, 1.3],
  [64, 72, 2.6],
  [89, 39, 1.4],
  [111, 20, 2],
  [158, 39, 1.2],
  [204, 15, 1.6],
  [236, 36, 1.3],
  [299, 74, 2],
  [338, 25, 1.2],
  [321, 142, 2.2],
  [306, 188, 1.1],
  [12, 215, 1],
  [74, 208, 2],
  [235, 203, 2],
  [169, 234, 1.4],
  [279, 236, 1.3],
  [344, 223, 1.5],
];

export function NightSky({ revealed = false }: { revealed?: boolean }) {
  const light = revealed ? "#fffbd6" : "#f7e9ff";
  return (
    <LinearGradient
      pointerEvents="none"
      colors={revealed ? ["#322979", "#a74cad", "#ff975a"] : ["#191653", "#5233ad", "#ab77f6"]}
      style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" viewBox="0 0 360 264" preserveAspectRatio="xMidYMid slice">
        <G fill="none" stroke="#c7bbff" strokeWidth="1.3" opacity=".55">
          <Path d="M-2 112 L23 92 L64 72 L35 30 L89 39 L111 20 M299 74 L338 25 L363 45 M321 142 L306 188 L344 223" />
          <Path d="M194 -15 l-51 38 M335 80 l-37 27 M80 160 l-74 56" />
        </G>
        <Circle cx="180" cy="125" r="111" fill={light} opacity=".09" />
        <Circle
          cx="180"
          cy="125"
          r="98"
          fill="none"
          stroke={light}
          strokeOpacity=".36"
          strokeDasharray="2 6"
        />
        <Circle cx="180" cy="125" r="88" fill={light} />
        <Circle cx="152" cy="77" r="16" fill="#9070c0" opacity=".1" />
        <Circle cx="122" cy="111" r="7" fill="#9070c0" opacity=".1" />
        <Circle cx="228" cy="145" r="18" fill="#9070c0" opacity=".1" />
        <Ellipse
          cx="180"
          cy="137"
          rx="163"
          ry="44"
          rotation={-16}
          origin="180,137"
          fill="none"
          stroke="#ffffff"
          strokeOpacity=".55"
          strokeWidth="1.5"
        />
        {stars.map(([x, y, r]) => (
          <Circle key={x} cx={x} cy={y} r={r} fill="#fff" />
        ))}
        <G fill="#ffdb76">
          <Path d="M57 116 Q58 132 70 133 Q58 135 57 150 Q54 135 43 133 Q55 131 57 116 M284 25 Q285 42 297 43 Q285 45 284 61 Q282 45 269 43 Q282 42 284 25 M294 153 Q294 164 302 165 Q294 166 294 177 Q292 166 285 165 Q292 164 294 153" />
        </G>
        <Path
          d="M0 231 Q11 217 27 222 Q37 195 68 214 Q91 201 102 224 Q138 220 152 251 H206 Q227 211 254 222 Q267 198 294 206 Q325 177 341 203 L360 201 V265 H0Z"
          fill="#352275"
          opacity=".72"
        />
        <Path
          d="M0 237 Q30 218 51 236 Q78 223 102 246 Q133 237 147 264 H217 Q225 240 258 243 Q271 216 301 228 Q331 205 360 220 V265 H0Z"
          fill="#1c194e"
        />
      </Svg>
    </LinearGradient>
  );
}
