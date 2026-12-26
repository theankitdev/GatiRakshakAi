
import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Screen, H, Card } from "../components/UI";
import { C } from "../constants/theme";

const journey = {
  id: "GR-2026-001",
  date: "26 December 2026",
  startTime: "09:15 AM",
  endTime: "10:05 AM",
  distance: "32.5",
  duration: "50 min",
  averageSpeed: 42,
  maxSpeed: 68,
  safetyScore: 94,
  overspeedEvents: 2,
  riskZones: 3,
  overrideEvents: 1,
};

const events = [
  {
    id: "1",
    title: "Journey started",
    description: "Vehicle journey initiated",
    time: "09:15 AM",
    icon: "play-circle" as const,
    color: C.green,
    background: C.paleGreen,
  },
  {
    id: "2",
    title: "Risk zone detected",
    description: "Approaching a high-risk road section",
    time: "09:28 AM",
    icon: "warning" as const,
    color: C.amber,
    background: C.paleAmber,
  },
  {
    id: "3",
    title: "Overspeed detected",
    description: "Speed reached 68 km/h · Limit 60 km/h",
    time: "09:35 AM",
    icon: "speedometer" as const,
    color: C.red,
    background: C.paleRed,
  },
  {
    id: "4",
    title: "Speed normalized",
    description: "Speed returned within the permitted limit",
    time: "09:38 AM",
    icon: "checkmark-circle" as const,
    color: C.green,
    background: C.paleGreen,
  },
  {
    id: "5",
    title: "Journey completed",
    description: "Destination reached successfully",
    time: "10:05 AM",
    icon: "flag" as const,
    color: C.blue,
    background: C.paleBlue,
  },
];

export default function JourneySummary() {
  const scoreColor =
    journey.safetyScore >= 90
      ? C.green
      : journey.safetyScore >= 70
      ? C.amber
      : C.red;

  return (
    <Screen contentStyle={styles.container}>
      <H
        title="Journey Summary"
        subtitle="Review your driving performance"
      />

      {/* Journey completion */}
      <Card style={styles.completionCard}>
        <View style={styles.completedIcon}>
          <Ionicons name="checkmark" size={28} color="#FFFFFF" />
        </View>

        <Text style={styles.completedTitle}>Journey completed!</Text>
        <Text style={styles.completedSubtitle}>
          Your demo journey has been completed successfully.
        </Text>

        <View style={styles.journeyId}>
          <Text style={styles.journeyIdText}>
            Journey ID: {journey.id}
          </Text>
        </View>

        <Text style={styles.dateText}>{journey.date}</Text>
      </Card>

      {/* Safety score */}
      <Card style={styles.scoreCard}>
        <Text style={styles.sectionLabel}>YOUR SAFETY SCORE</Text>

        <View style={styles.scoreContent}>
          <View
            style={[
              styles.scoreCircle,
              { borderColor: scoreColor },
            ]}
          >
            <Text style={[styles.scoreNumber, { color: scoreColor }]}>
              {journey.safetyScore}
            </Text>
            <Text style={styles.scoreOutOf}>/ 100</Text>
          </View>

          <View style={styles.scoreInfo}>
            <View
              style={[
                styles.scoreBadge,
                { backgroundColor: C.paleGreen },
              ]}
            >
              <Text style={{ color: C.green, fontWeight: "900", fontSize: 11 }}>
                Excellent
              </Text>
            </View>

            <Text style={styles.scoreDescription}>
              Good driving performance! Continue following road safety rules.
            </Text>
          </View>
        </View>
      </Card>

      {/* Journey statistics */}
      <Text style={styles.sectionTitle}>Journey statistics</Text>

      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: C.paleBlue }]}>
            <Ionicons name="navigate" size={19} color={C.blue} />
          </View>
          <Text style={styles.statValue}>{journey.distance} km</Text>
          <Text style={styles.statLabel}>Distance travelled</Text>
        </Card>

        <Card style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: C.paleGreen }]}>
            <Ionicons name="time-outline" size={19} color={C.green} />
          </View>
          <Text style={styles.statValue}>{journey.duration}</Text>
          <Text style={styles.statLabel}>Journey duration</Text>
        </Card>

        <Card style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: C.paleAmber }]}>
            <Ionicons name="speedometer-outline" size={19} color={C.amber} />
          </View>
          <Text style={styles.statValue}>{journey.averageSpeed} km/h</Text>
          <Text style={styles.statLabel}>Average speed</Text>
        </Card>

        <Card style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: C.paleRed }]}>
            <Ionicons name="flash-outline" size={19} color={C.red} />
          </View>
          <Text style={styles.statValue}>{journey.maxSpeed} km/h</Text>
          <Text style={styles.statLabel}>Maximum speed</Text>
        </Card>
      </View>

      {/* Safety events */}
      <Text style={styles.sectionTitle}>Safety overview</Text>

      <Card style={styles.safetyCard}>
        <SafetyRow
          icon="warning-outline"
          title="Overspeed events"
          value={journey.overspeedEvents}
          color={C.red}
          background={C.paleRed}
        />

        <View style={styles.divider} />

        <SafetyRow
          icon="alert-circle-outline"
          title="Risk zones encountered"
          value={journey.riskZones}
          color={C.amber}
          background={C.paleAmber}
        />

        <View style={styles.divider} />

        <SafetyRow
          icon="flash-outline"
          title="Overtake overrides"
          value={journey.overrideEvents}
          color={C.blue}
          background={C.paleBlue}
        />
      </Card>

      {/* Journey timeline */}
      <Text style={styles.sectionTitle}>Journey timeline</Text>

      <Card style={styles.timelineCard}>
        {events.map((event, index) => (
          <View key={event.id} style={styles.timelineRow}>
            <View style={styles.timelineTrack}>
              <View
                style={[
                  styles.timelineIcon,
                  { backgroundColor: event.background },
                ]}
              >
                <Ionicons
                  name={event.icon}
                  size={17}
                  color={event.color}
                />
              </View>

              {index !== events.length - 1 && (
                <View style={styles.timelineLine} />
              )}
            </View>

            <View style={styles.timelineContent}>
              <View style={styles.timelineHeading}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventTime}>{event.time}</Text>
              </View>

              <Text style={styles.eventDescription}>
                {event.description}
              </Text>
            </View>
          </View>
        ))}
      </Card>

      {/* Journey timings */}
      <Text style={styles.sectionTitle}>Journey timings</Text>

      <Card style={styles.timingCard}>
        <View style={styles.timingRow}>
          <View style={styles.timingIcon}>
            <Ionicons name="play-circle-outline" size={21} color={C.green} />
          </View>
          <View style={styles.timingInfo}>
            <Text style={styles.timingLabel}>Start time</Text>
            <Text style={styles.timingValue}>{journey.startTime}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.timingRow}>
          <View style={styles.timingIcon}>
            <Ionicons name="flag-outline" size={21} color={C.blue} />
          </View>
          <View style={styles.timingInfo}>
            <Text style={styles.timingLabel}>End time</Text>
            <Text style={styles.timingValue}>{journey.endTime}</Text>
          </View>
        </View>
      </Card>

      {/* Actions */}
      <Pressable
        onPress={() => router.replace("/(tabs)")}
        style={styles.homeButton}
      >
        <Ionicons name="home-outline" size={18} color="#FFFFFF" />
        <Text style={styles.homeButtonText}>Back to Home</Text>
      </Pressable>

      <Text style={styles.demoNote}>
        All journey statistics and events are sample demo data. They are not
        fetched from GPS, ESP32 or a backend server.
      </Text>
    </Screen>
  );
}

function SafetyRow({
  icon,
  title,
  value,
  color,
  background,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: number;
  color: string;
  background: string;
}) {
  return (
    <View style={styles.safetyRow}>
      <View style={[styles.safetyIcon, { backgroundColor: background }]}>
        <Ionicons name={icon} size={19} color={color} />
      </View>

      <Text style={styles.safetyTitle}>{title}</Text>

      <Text style={styles.safetyValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 35,
  },
  completionCard: {
    backgroundColor: C.navy,
    padding: 22,
    alignItems: "center",
    marginTop: 8,
  },
  completedIcon: {
    height: 55,
    width: 55,
    borderRadius: 30,
    backgroundColor: C.green,
    alignItems: "center",
    justifyContent: "center",
  },
  completedTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "900",
    marginTop: 14,
  },
  completedSubtitle: {
    color: "#D5E0F1",
    fontSize: 11,
    textAlign: "center",
    marginTop: 6,
  },
  journeyId: {
    backgroundColor: "#263B5C",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 14,
  },
  journeyIdText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "800",
  },
  dateText: {
    color: "#B8C8E0",
    fontSize: 11,
    marginTop: 12,
  },
  scoreCard: {
    padding: 18,
    marginTop: 15,
  },
  sectionLabel: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
  },
  scoreContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginTop: 17,
  },
  scoreCircle: {
    height: 105,
    width: 105,
    borderRadius: 55,
    borderWidth: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  scoreNumber: {
    fontSize: 32,
    fontWeight: "900",
  },
  scoreOutOf: {
    color: C.muted,
    fontSize: 10,
  },
  scoreInfo: {
    flex: 1,
  },
  scoreBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  scoreDescription: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 9,
  },
  sectionTitle: {
    color: C.navy,
    fontSize: 16,
    fontWeight: "900",
    marginTop: 24,
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 11,
  },
  statCard: {
    width: "48%",
    flexGrow: 1,
    padding: 14,
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  statValue: {
    color: C.navy,
    fontSize: 16,
    fontWeight: "900",
  },
  statLabel: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
  },
  safetyCard: {
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  safetyRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    gap: 11,
  },
  safetyIcon: {
    width: 37,
    height: 37,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  safetyTitle: {
    flex: 1,
    color: C.text,
    fontSize: 12,
    fontWeight: "700",
  },
  safetyValue: {
    color: C.navy,
    fontSize: 16,
    fontWeight: "900",
  },
  divider: {
    height: 1,
    backgroundColor: C.border,
  },
  timelineCard: {
    padding: 15,
  },
  timelineRow: {
    flexDirection: "row",
    minHeight: 76,
    gap: 12,
  },
  timelineTrack: {
    alignItems: "center",
    width: 34,
  },
  timelineIcon: {
    width: 34,
    height: 34,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: C.border,
    marginVertical: 4,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 2,
    paddingBottom: 15,
  },
  timelineHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 5,
  },
  eventTitle: {
    color: C.navy,
    fontSize: 12,
    fontWeight: "900",
    flex: 1,
  },
  eventTime: {
    color: C.muted,
    fontSize: 10,
  },
  eventDescription: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },
  timingCard: {
    paddingHorizontal: 15,
  },
  timingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 13,
  },
  timingIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: C.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  timingInfo: {
    flex: 1,
  },
  timingLabel: {
    color: C.muted,
    fontSize: 10,
  },
  timingValue: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "900",
    marginTop: 4,
  },
  homeButton: {
    backgroundColor: C.blue,
    padding: 15,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 24,
  },
  homeButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  demoNote: {
    color: C.muted,
    fontSize: 10,
    textAlign: "center",
    lineHeight: 16,
    marginTop: 13,
  },
});
