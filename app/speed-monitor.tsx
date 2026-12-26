
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Screen, H, Card, Btn } from "../components/UI";
import { useApp } from "../context/AppContext";
import { C } from "../constants/theme";

const SPEED_LIMIT = 60;

export default function SpeedMonitor() {
  const { speed, setSpeed } = useApp();

  const [overrideActive, setOverrideActive] = useState(false);
  const [overrideTime, setOverrideTime] = useState(10);
  const [limiting, setLimiting] = useState(false);

  const isOverspeed = speed > SPEED_LIMIT;
  const isSafe = speed <= SPEED_LIMIT;

  const statusColor = overrideActive
    ? "#1769E8"
    : isOverspeed
    ? C.red
    : C.green;

  useEffect(() => {
    if (!overrideActive) return;

    if (overrideTime <= 0) {
      setOverrideActive(false);
      setOverrideTime(10);
      return;
    }

    const timer = setTimeout(() => {
      setOverrideTime((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [overrideActive, overrideTime]);

  useEffect(() => {
    if (!limiting || speed <= SPEED_LIMIT) {
      if (speed <= SPEED_LIMIT) setLimiting(false);
      return;
    }

    const timer = setTimeout(() => {
      setSpeed(Math.max(SPEED_LIMIT, speed - 2));
    }, 1000);

    return () => clearTimeout(timer);
  }, [limiting, speed, setSpeed]);

  const startOverride = () => {
    if (overrideActive) return;
    setOverrideTime(10);
    setOverrideActive(true);
    setLimiting(false);
  };

  const startLimiting = () => {
    if (speed > SPEED_LIMIT) {
      setLimiting(true);
    }
  };

  const adjustSpeed = (amount: number) => {
    setSpeed(Math.max(0, Math.min(130, speed + amount)));
    setLimiting(false);
  };

  return (
    <Screen contentStyle={styles.container}>
      <H
        title="Speed Monitor"
        subtitle="Real-time driving safety dashboard"
      />

      {/* Device status */}
      <View style={styles.deviceStatus}>
        <View style={styles.deviceLeft}>
          <View style={styles.deviceIcon}>
            <Ionicons name="bluetooth" size={17} color={C.blue} />
          </View>
          <View>
            <Text style={styles.deviceTitle}>Safety device</Text>
            <Text style={styles.deviceSubtitle}>Demo connection</Text>
          </View>
        </View>

        <View style={styles.connectedBadge}>
          <View style={styles.greenDot} />
          <Text style={styles.connectedText}>Simulated</Text>
        </View>
      </View>

      {/* Speedometer */}
      <Card style={styles.speedCard}>
        <View style={styles.speedCardHeader}>
          <Text style={styles.cardLabel}>CURRENT SPEED</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: overrideActive ? "#EAF2FF" : isOverspeed ? C.paleRed : C.paleGreen },
            ]}
          >
            <View
              style={[
                styles.statusDot,
                { backgroundColor: statusColor },
              ]}
            />
            <Text style={[styles.statusText, { color: statusColor }]}>
              {overrideActive
                ? "OVERRIDE"
                : isOverspeed
                ? "OVERSPEED"
                : "SAFE"}
            </Text>
          </View>
        </View>

        <View style={styles.speedCircle}>
          <View
            style={[
              styles.circleInner,
              { borderColor: statusColor },
            ]}
          >
            <Text style={styles.speedNumber}>{speed}</Text>
            <Text style={styles.speedUnit}>km/h</Text>
          </View>
        </View>

        <Text style={styles.speedCaption}>
          {overrideActive
            ? "Temporary overtake override active"
            : isOverspeed
            ? "You are exceeding the speed limit"
            : "You are driving within the speed limit"}
        </Text>

        <View style={styles.speedLimitRow}>
          <View>
            <Text style={styles.limitLabel}>Applicable speed limit</Text>
            <Text style={styles.limitValue}>{SPEED_LIMIT} km/h</Text>
          </View>

          <View style={styles.limitIcon}>
            <Ionicons name="speedometer-outline" size={22} color={C.blue} />
          </View>
        </View>
      </Card>

      {/* Overspeed warning */}
      {isOverspeed && !overrideActive && (
        <View style={styles.warningCard}>
          <Ionicons name="warning" size={23} color={C.red} />
          <View style={styles.warningContent}>
            <Text style={styles.warningTitle}>Overspeed detected</Text>
            <Text style={styles.warningDescription}>
              Reduce your speed to {SPEED_LIMIT} km/h or below.
            </Text>
          </View>
        </View>
      )}

      {/* Override timer */}
      {overrideActive && (
        <View style={styles.overrideCard}>
          <View style={styles.overrideHeader}>
            <Ionicons name="flash" size={21} color={C.blue} />
            <Text style={styles.overrideTitle}>
              Overtake override active
            </Text>
          </View>

          <Text style={styles.timerNumber}>{overrideTime}s</Text>
          <Text style={styles.overrideDescription}>
            Temporary demo override. Normal monitoring resumes when the timer ends.
          </Text>

          <Pressable
            onPress={() => {
              setOverrideActive(false);
              setOverrideTime(10);
            }}
            style={styles.cancelOverride}
          >
            <Text style={styles.cancelText}>Cancel override</Text>
          </Pressable>
        </View>
      )}

      {/* Speed controls */}
      <Text style={styles.sectionTitle}>Demo speed controls</Text>
      <Card style={styles.controlsCard}>
        <Text style={styles.controlDescription}>
          Adjust sample vehicle speed to test different safety states.
        </Text>

        <View style={styles.controlButtons}>
          <Pressable
            style={styles.speedButton}
            onPress={() => adjustSpeed(-5)}
          >
            <Ionicons name="remove" size={20} color={C.blue} />
            <Text style={styles.speedButtonText}>5 km/h</Text>
          </Pressable>

          <Pressable
            style={[styles.speedButton, styles.increaseButton]}
            onPress={() => adjustSpeed(5)}
          >
            <Ionicons name="add" size={20} color="#FFFFFF" />
            <Text style={styles.increaseButtonText}>5 km/h</Text>
          </Pressable>
        </View>

        <View style={styles.presetRow}>
          {[30, 50, 60, 80, 100].map((value) => (
            <Pressable
              key={value}
              onPress={() => {
                setSpeed(value);
                setLimiting(false);
              }}
              style={[
                styles.presetButton,
                speed === value && styles.selectedPreset,
              ]}
            >
              <Text
                style={[
                  styles.presetText,
                  speed === value && styles.selectedPresetText,
                ]}
              >
                {value}
              </Text>
            </Pressable>
          ))}
        </View>
      </Card>

      {/* Safety actions */}
      <Text style={styles.sectionTitle}>Safety actions</Text>

      <Card style={styles.actionCard}>
        <View style={styles.actionRow}>
          <View style={styles.actionIcon}>
            <Ionicons name="speedometer" size={21} color={C.green} />
          </View>

          <View style={styles.actionInfo}>
            <Text style={styles.actionTitle}>Gradual speed limiting</Text>
            <Text style={styles.actionDescription}>
              Simulate reducing speed by 2 km/h every second.
            </Text>
          </View>
        </View>

        <Btn
          title={
            limiting
              ? "Speed reduction in progress..."
              : "Start speed reduction"
          }
          onPress={startLimiting}
          disabled={!isOverspeed || limiting || overrideActive}
        />

        {limiting && (
          <Text style={styles.progressText}>
            Demo speed reduction active: {speed} km/h
          </Text>
        )}
      </Card>

      <Card style={styles.actionCard}>
        <View style={styles.actionRow}>
          <View style={[styles.actionIcon, { backgroundColor: C.paleBlue }]}>
            <Ionicons name="flash" size={21} color={C.blue} />
          </View>

          <View style={styles.actionInfo}>
            <Text style={styles.actionTitle}>Temporary overtake</Text>
            <Text style={styles.actionDescription}>
              Request a 10-second demo override.
            </Text>
          </View>
        </View>

        <Btn
          title={overrideActive ? "Override active" : "Request overtake override"}
          outline
          onPress={startOverride}
          disabled={overrideActive || limiting}
        />
      </Card>

      {/* Navigation */}
      <Pressable
        style={styles.mapLink}
        onPress={() => router.push("/(tabs)/map")}
      >
        <Ionicons name="map-outline" size={19} color={C.blue} />
        <Text style={styles.mapLinkText}>View road safety map</Text>
        <Ionicons name="chevron-forward" size={17} color={C.blue} />
      </Pressable>

      <Text style={styles.demoNote}>
        Demo simulation only. No actual vehicle speed control or hardware commands are performed.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 35,
  },
  deviceStatus: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 13,
    marginTop: 8,
    marginBottom: 15,
  },
  deviceLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  deviceIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: C.paleBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  deviceTitle: {
    color: C.navy,
    fontWeight: "800",
    fontSize: 12,
  },
  deviceSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 3,
  },
  connectedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: C.paleGreen,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  greenDot: {
    height: 6,
    width: 6,
    borderRadius: 4,
    backgroundColor: C.green,
  },
  connectedText: {
    color: C.green,
    fontSize: 10,
    fontWeight: "800",
  },
  speedCard: {
    padding: 18,
    alignItems: "center",
  },
  speedCardHeader: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardLabel: {
    color: C.muted,
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 9,
    fontWeight: "900",
  },
  speedCircle: {
    width: 205,
    height: 205,
    borderRadius: 110,
    borderWidth: 9,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 23,
    marginBottom: 16,
  },
  circleInner: {
    width: 177,
    height: 177,
    borderRadius: 90,
    borderWidth: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  speedNumber: {
    color: C.navy,
    fontSize: 61,
    fontWeight: "900",
  },
  speedUnit: {
    color: C.muted,
    fontSize: 13,
    fontWeight: "700",
    marginTop: -5,
  },
  speedCaption: {
    color: C.muted,
    fontSize: 11,
    textAlign: "center",
    marginBottom: 19,
  },
  speedLimitRow: {
    width: "100%",
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  limitLabel: {
    color: C.muted,
    fontSize: 11,
  },
  limitValue: {
    color: C.navy,
    fontSize: 19,
    fontWeight: "900",
    marginTop: 4,
  },
  limitIcon: {
    backgroundColor: C.paleBlue,
    padding: 10,
    borderRadius: 12,
  },
  warningCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: C.paleRed,
    borderRadius: 14,
    padding: 15,
    marginTop: 13,
  },
  warningContent: {
    flex: 1,
  },
  warningTitle: {
    color: C.red,
    fontWeight: "900",
    fontSize: 13,
  },
  warningDescription: {
    color: C.text,
    fontSize: 11,
    marginTop: 4,
  },
  overrideCard: {
    backgroundColor: C.paleBlue,
    borderRadius: 15,
    padding: 16,
    marginTop: 13,
    alignItems: "center",
  },
  overrideHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  overrideTitle: {
    color: C.blue,
    fontSize: 13,
    fontWeight: "900",
  },
  timerNumber: {
    color: C.navy,
    fontSize: 38,
    fontWeight: "900",
    marginTop: 9,
  },
  overrideDescription: {
    color: C.muted,
    fontSize: 11,
    textAlign: "center",
    marginTop: 4,
  },
  cancelOverride: {
    marginTop: 12,
    padding: 8,
  },
  cancelText: {
    color: C.blue,
    fontSize: 12,
    fontWeight: "900",
  },
  sectionTitle: {
    color: C.navy,
    fontSize: 15,
    fontWeight: "900",
    marginTop: 23,
    marginBottom: 11,
  },
  controlsCard: {
    padding: 15,
  },
  controlDescription: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 17,
  },
  controlButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 15,
  },
  speedButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    padding: 12,
    borderRadius: 11,
    backgroundColor: C.paleBlue,
  },
  speedButtonText: {
    color: C.blue,
    fontSize: 12,
    fontWeight: "900",
  },
  increaseButton: {
    backgroundColor: C.blue,
  },
  increaseButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  presetRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 7,
    marginTop: 13,
  },
  presetButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 9,
    backgroundColor: C.bg,
  },
  selectedPreset: {
    backgroundColor: C.navy,
  },
  presetText: {
    color: C.text,
    fontSize: 11,
    fontWeight: "800",
  },
  selectedPresetText: {
    color: "#FFFFFF",
  },
  actionCard: {
    padding: 15,
    marginBottom: 11,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginBottom: 15,
  },
  actionIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: C.paleGreen,
    alignItems: "center",
    justifyContent: "center",
  },
  actionInfo: {
    flex: 1,
  },
  actionTitle: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "900",
  },
  actionDescription: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 4,
  },
  progressText: {
    color: C.green,
    fontSize: 10,
    fontWeight: "800",
    marginTop: 9,
    textAlign: "center",
  },
  mapLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 15,
    marginTop: 8,
  },
  mapLinkText: {
    color: C.blue,
    fontSize: 12,
    fontWeight: "900",
  },
  demoNote: {
    color: C.muted,
    fontSize: 10,
    textAlign: "center",
    lineHeight: 16,
    marginTop: 8,
  },
});
