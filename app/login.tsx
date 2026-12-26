import React, { useRef, useState } from "react";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { router } from "expo-router";
import Svg, { Circle, G, Path, Rect, Text as SvgText } from "react-native-svg";
import { Screen, H, Btn } from "../components/UI";
import { C } from "../constants/theme";

const SIGNAL = "#FFC400";

type FieldProps = TextInputProps & {
  label: string;
  error?: string;
  inputRef?: React.Ref<TextInput>;
};

function Field({ label, error, inputRef, ...props }: FieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={s.field}>
      <Text style={s.label}>{label}</Text>
      <TextInput
        ref={inputRef}
        accessibilityLabel={label}
        placeholderTextColor={C.muted}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[s.input, focused && s.focused, !!error && s.invalid]}
        {...props}
      />
      {!!error && <Text style={s.error}>{error}</Text>}
    </View>
  );
}

function RoadScene() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 360 220" preserveAspectRatio="xMidYMax slice">
      <Rect width="360" height="220" fill="#DDF0FF" />
      <Circle cx="284" cy="46" r="24" fill={SIGNAL} />
      <Path d="M40 48h50a12 12 0 0 0-14-16a18 18 0 0 0-32 4a8 8 0 0 0-4 12z" fill="#fff" />
      {/* city */}
      <Path d="M0 130V92h28V70h30v36h22V84h34v46zM236 130V90h26V66h32v34h24V82h42v48z" fill="#9DBBDD" />
      {/* ground and road */}
      <Rect y="128" width="360" height="92" fill="#4CAF72" />
      <Path d="M150 128h60l90 92H60z" fill="#3A4256" />
      <Path d="M178 134h4l1 12h-6zM176 158h8l2 18h-12z" fill="#fff" />
      {/* traffic light */}
      <Rect x="72" y="112" width="6" height="68" fill="#3A4256" />
      <Rect x="62" y="62" width="26" height="58" rx="8" fill="#232A3B" />
      <Circle cx="75" cy="74" r="7" fill="#F0524F" />
      <Circle cx="75" cy="91" r="7" fill={SIGNAL} />
      <Circle cx="75" cy="108" r="7" fill="#3DDC84" />
      {/* speed limit sign */}
      <Rect x="292" y="132" width="6" height="56" fill="#3A4256" />
      <Circle cx="295" cy="120" r="24" fill="#fff" stroke="#E53935" strokeWidth="6" />
      <SvgText x="295" y="126" fontSize="17" fontWeight="bold" textAnchor="middle" fill="#232A3B">40</SvgText>
      {/* car, rear view */}
      <G>
        <Rect x="141" y="198" width="14" height="18" rx="4" fill="#151A26" />
        <Rect x="205" y="198" width="14" height="18" rx="4" fill="#151A26" />
        <Path d="M148 178l10-22q2-5 8-5h28q6 0 8 5l10 22z" fill="#E94B3C" />
        <Path d="M157 176l7-17h32l7 17z" fill="#BFE3FF" />
        <Rect x="136" y="174" width="88" height="32" rx="10" fill="#E94B3C" />
        <Rect x="143" y="182" width="14" height="8" rx="3" fill={SIGNAL} />
        <Rect x="203" y="182" width="14" height="8" rx="3" fill={SIGNAL} />
        <Rect x="166" y="188" width="28" height="10" rx="2" fill="#fff" />
      </G>
    </Svg>
  );
}

export default function Login() {
  const [n, setN] = useState("Rohan Sharma");
  const [e, setE] = useState("rohan@example.com");
  const [tried, setTried] = useState(false);
  const emailRef = useRef<TextInput>(null);

  const nameError = tried && !n.trim() ? "Enter your name." : undefined;
  const emailError =
    tried && !e.includes("@") ? "Enter a valid email address." : undefined;

  const submit = () => {
    setTried(true);
    if (n.trim() && e.includes("@")) router.replace("/(tabs)/home");
  };

  return (
    <Screen>
      <H title="Welcome back" back />

      <View
        style={s.art}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <RoadScene />
      </View>
      <Text style={s.headline}>Drive safe.{"\n"}Keep India safe.</Text>

      <Field
        label="Your name"
        value={n}
        onChangeText={setN}
        error={nameError}
        placeholder="Full name"
        autoComplete="name"
        textContentType="name"
        returnKeyType="next"
        onSubmitEditing={() => emailRef.current?.focus()}
      />
      <Field
        label="Email address"
        inputRef={emailRef}
        value={e}
        onChangeText={setE}
        error={emailError}
        placeholder="name@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="go"
        onSubmitEditing={submit}
      />

      <View style={s.action}>
        <Btn title="Continue to dashboard" onPress={submit} />
      </View>
      <Text style={s.note}>Demo sign-in only. No account is created.</Text>
    </Screen>
  );
}

const s = StyleSheet.create({
  art: { height: 220, borderRadius: 24, overflow: "hidden", marginTop: 12 },
  headline: {
    color: C.navy,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "900",
    marginVertical: 20,
  },
  field: { marginBottom: 16 },
  label: { color: C.navy, fontSize: 14, fontWeight: "700", marginBottom: 8 },
  input: {
    backgroundColor: "#fff",
    color: C.navy,
    fontSize: 16,
    borderWidth: 2,
    borderColor: C.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  focused: { borderColor: C.navy },
  invalid: { borderColor: "#C62828" },
  error: { color: "#C62828", fontSize: 13, marginTop: 6 },
  action: { marginTop: 8 },
  note: { color: C.muted, fontSize: 12, textAlign: "center", marginTop: 16 },
});