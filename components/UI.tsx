
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  StatusBar,
  type ViewStyle,
  type TextStyle,
  type StyleProp,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { C } from "../constants/theme";

export function Screen({
  children,
  style,
  contentStyle,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}) {
  return (
    <SafeAreaView style={[styles.screen, style]} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.content, contentStyle]}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function H({
  title,
  back = false,
  subtitle,
  right,
}: {
  title: string;
  back?: boolean;
  subtitle?: string;
  right?: React.ReactNode;
}) {
  return (
    <View style={styles.header}>
      {back && (
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Ionicons name="chevron-back" size={23} color={C.navy} />
        </Pressable>
      )}

      <View style={{ flex: 1 }}>
        <Text style={styles.heading}>{title}</Text>
        {subtitle ? <Text style={styles.subheading}>{subtitle}</Text> : null}
      </View>

      {right}
    </View>
  );
}

export function Btn({
  title,
  onPress,
  outline = false,
  disabled = false,
  icon,
  style,
}: {
  title: string;
  onPress: () => void;
  outline?: boolean;
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        outline && styles.outlineButton,
        disabled && { opacity: 0.5 },
        pressed && { opacity: 0.8, transform: [{ scale: 0.99 }] },
        style,
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={18}
          color={outline ? C.blue : "#fff"}
        />
      )}
      <Text style={[styles.buttonText, outline && styles.outlineText]}>
        {title}
      </Text>
    </Pressable>
  );
}

export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Label({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return <Text style={[styles.label, style]}>{children}</Text>;
}

export function SectionHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && (
        <Pressable onPress={onAction}>
          <Text style={styles.action}>{action}</Text>
        </Pressable>
      )}
    </View>
  );
}

export function IconButton({
  icon,
  onPress,
  color = C.navy,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  color?: string;
}) {
  return (
    <Pressable onPress={onPress} style={styles.iconButton}>
      <Ionicons name={icon} size={21} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F4F7FC",
  },
  content: {
    paddingHorizontal: 15,
    paddingTop: 8,
    paddingBottom: 25,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17,
    gap: 10,
  },
  back: {
    width: 36,
    height: 36,
    justifyContent: "center",
  },
  heading: {
    color: C.navy,
    fontSize: 20,
    fontWeight: "800",
  },
  subheading: {
    color: C.muted,
    fontSize: 12,
    marginTop: 3,
  },
  button: {
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: "#1263E8",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
    paddingHorizontal: 17,
    marginTop: 10,
    elevation: 2,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "800",
  },
  outlineButton: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: C.blue,
    elevation: 0,
  },
  outlineText: {
    color: C.blue,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 14,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: "#E9EEF6",
    elevation: 1,
    shadowColor: "#193A68",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
  },
  label: {
    color: C.muted,
    fontSize: 12,
    fontWeight: "600",
  },
  section: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 17,
    marginBottom: 11,
  },
  sectionTitle: {
    color: C.navy,
    fontSize: 15,
    fontWeight: "800",
  },
  action: {
    color: C.blue,
    fontSize: 12,
    fontWeight: "700",
  },
  iconButton: {
    height: 39,
    width: 39,
    borderRadius: 12,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 1,
  },
});
