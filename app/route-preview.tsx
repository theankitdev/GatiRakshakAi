
import React from "react";
import {
  Text,
  View,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Screen, H, Card, Btn } from "../components/UI";
import { useApp } from "../context/AppContext";
import { C } from "../constants/theme";

export default function Route() {
  const { zones } = useApp();

  const highRisk = zones.filter((z) => z.severity === "High").length;
  const mediumRisk = zones.filter((z) => z.severity === "Medium").length;
  const lowRisk = zones.filter((z) => z.severity === "Low").length;

  const getRiskStyle = (severity: string) => {
    if (severity === "High") {
      return {
        color: C.red,
        background: C.paleRed,
        icon: "warning" as const,
      };
    }

    if (severity === "Medium") {
      return {
        color: C.amber,
        background: C.paleAmber,
        icon: "alert-circle" as const,
      };
    }

    return {
      color: C.green,
      background: C.paleGreen,
      icon: "checkmark-circle" as const,
    };
  };

  return (
    <Screen contentStyle={styles.container}>
      <H
        title="Route & Risk Preview"
        subtitle="Review road conditions before travelling"
        back
      />

      {/* Route overview */}
      <Card style={styles.routeCard}>
        <View style={styles.routeTop}>
          <View style={styles.routeTag}>
            <Ionicons name="navigate" size={13} color="#AFCBFF" />
            <Text style={styles.routeTagText}>SAMPLE ROUTE</Text>
          </View>

          <View style={styles.routeTag}>
            <View style={styles.routeDot} />
            <Text style={styles.routeTagText}>Demo data</Text>
          </View>
        </View>

        <View style={styles.destinationRow}>
          <View style={styles.routeTrack}>
            <View style={styles.startDot} />
            <View style={styles.trackLine} />
            <View style={styles.endDot} />
          </View>

          <View style={styles.destinationInfo}>
            <Text style={styles.destinationLabel}>STARTING POINT</Text>
            <Text style={styles.destinationName}>Bhubaneswar</Text>

            <View style={styles.destinationGap} />

            <Text style={styles.destinationLabel}>DESTINATION</Text>
            <Text style={styles.destinationName}>Cuttack</Text>
          </View>
        </View>

        <View style={styles.routeDivider} />

        <View style={styles.routeStats}>
          <RouteStat
            icon="navigate-outline"
            value="28 km"
            label="Distance"
          />
          <RouteStat
            icon="time-outline"
            value="45 min"
            label="Estimated time"
          />
          <RouteStat
            icon="car-outline"
            value="NH-16"
            label="Road"
          />
        </View>
      </Card>

      {/* Risk summary */}
      <Text style={styles.sectionTitle}>Route risk overview</Text>

      <View style={styles.riskSummaryRow}>
        <RiskSummary
          count={highRisk}
          label="High risk"
          color={C.red}
          background={C.paleRed}
        />
        <RiskSummary
          count={mediumRisk}
          label="Medium"
          color={C.amber}
          background={C.paleAmber}
        />
        <RiskSummary
          count={lowRisk}
          label="Low risk"
          color={C.green}
          background={C.paleGreen}
        />
      </View>

      {/* Risk zones */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Risk points along route</Text>
          <Text style={styles.sectionSubtitle}>
            {zones.length} sample road-risk locations
          </Text>
        </View>
      </View>

      {zones.length === 0 ? (
        <Card style={styles.emptyCard}>
          <Ionicons name="shield-checkmark" size={30} color={C.green} />
          <Text style={styles.emptyTitle}>No risk points found</Text>
          <Text style={styles.emptyDescription}>
            No sample risk zones are currently available.
          </Text>
        </Card>
      ) : (
        zones.map((z, index) => {
          const risk = getRiskStyle(z.severity);

          return (
            <Card key={z.id} style={styles.riskCard}>
              <View style={styles.riskCardTop}>
                <View style={styles.riskTitleContainer}>
                  <View
                    style={[
                      styles.riskIcon,
                      { backgroundColor: risk.background },
                    ]}
                  >
                    <Ionicons
                      name={risk.icon}
                      size={20}
                      color={risk.color}
                    />
                  </View>

                  <View style={styles.riskTitleInfo}>
                    <Text style={styles.riskName}>{z.title}</Text>
                    <Text style={styles.riskRoad}>{z.road}</Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.severityBadge,
                    { backgroundColor: risk.background },
                  ]}
                >
                  <Text style={[styles.severityText, { color: risk.color }]}>
                    {z.severity}
                  </Text>
                </View>
              </View>

              <View style={styles.riskDetails}>
                <View style={styles.riskDetailItem}>
                  <Ionicons
                    name="location-outline"
                    size={15}
                    color={C.muted}
                  />
                  <Text style={styles.riskDetailText}>{z.distance}</Text>
                </View>

                <View style={styles.riskDetailItem}>
                  <Ionicons
                    name="speedometer-outline"
                    size={15}
                    color={C.muted}
                  />
                  <Text style={styles.riskDetailText}>
                    Limit: {z.speedLimit} km/h
                  </Text>
                </View>
              </View>

              <View style={styles.riskFooter}>
                <View style={styles.verification}>
                  <Ionicons
                    name={
                      z.verified
                        ? "checkmark-circle"
                        : "alert-circle-outline"
                    }
                    size={14}
                    color={z.verified ? C.green : C.amber}
                  />
                  <Text
                    style={[
                      styles.verificationText,
                      { color: z.verified ? C.green : C.amber },
                    ]}
                  >
                    {z.verified ? "Verified sample" : "Unverified"}
                  </Text>
                </View>

                <Text style={styles.segmentNumber}>
                  POINT {index + 1}
                </Text>
              </View>
            </Card>
          );
        })
      )}

      {/* Safety reminder */}
      <View style={styles.reminderCard}>
        <Ionicons name="shield-checkmark" size={21} color={C.blue} />
        <View style={{ flex: 1 }}>
          <Text style={styles.reminderTitle}>Drive safely</Text>
          <Text style={styles.reminderText}>
            Follow actual road signs and posted speed limits. This route
            preview uses sample information only.
          </Text>
        </View>
      </View>

      {/* Actions */}
      <Btn
        title="Start demo journey"
        onPress={() => router.push("/speed-monitor")}
      />

      <Pressable
        onPress={() => router.back()}
        style={styles.backButton}
      >
        <Text style={styles.backText}>Go back</Text>
      </Pressable>

      <Text style={styles.demoNote}>
        Sample route: Bhubaneswar to Cuttack. Risk locations and route
        statistics are not live navigation data.
      </Text>
    </Screen>
  );
}

function RouteStat({
  icon,
  value,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
}) {
  return (
    <View style={styles.routeStat}>
      <Ionicons name={icon} size={19} color="#AFCBFF" />
      <Text style={styles.routeStatValue}>{value}</Text>
      <Text style={styles.routeStatLabel}>{label}</Text>
    </View>
  );
}

function RiskSummary({
  count,
  label,
  color,
  background,
}: {
  count: number;
  label: string;
  color: string;
  background: string;
}) {
  return (
    <View style={[styles.riskSummary, { backgroundColor: background }]}>
      <Text style={[styles.riskCount, { color }]}>{count}</Text>
      <Text style={[styles.riskLabel, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 35,
  },
  routeCard: {
    backgroundColor: C.navy,
    padding: 19,
    marginTop: 8,
  },
  routeTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  routeTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  routeTagText: {
    color: "#AFCBFF",
    fontSize: 10,
    fontWeight: "900",
  },
  routeDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: C.green,
  },
  destinationRow: {
    flexDirection: "row",
    marginTop: 24,
  },
  routeTrack: {
    width: 23,
    alignItems: "center",
    paddingTop: 5,
  },
  startDot: {
    height: 11,
    width: 11,
    borderRadius: 7,
    backgroundColor: C.green,
  },
  trackLine: {
    width: 2,
    height: 42,
    backgroundColor: "#6683AD",
  },
  endDot: {
    height: 11,
    width: 11,
    borderRadius: 7,
    backgroundColor: "#FFFFFF",
  },
  destinationInfo: {
    flex: 1,
    marginLeft: 9,
  },
  destinationLabel: {
    color: "#AFCBFF",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  destinationName: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
    marginTop: 3,
  },
  destinationGap: {
    height: 19,
  },
  routeDivider: {
    height: 1,
    backgroundColor: "#314766",
    marginVertical: 19,
  },
  routeStats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  routeStat: {
    flex: 1,
    alignItems: "center",
    gap: 5,
  },
  routeStatValue: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  routeStatLabel: {
    color: "#AFCBFF",
    fontSize: 9,
  },
  sectionTitle: {
    color: C.navy,
    fontSize: 16,
    fontWeight: "900",
  },
  sectionSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  riskSummaryRow: {
    flexDirection: "row",
    gap: 9,
    marginTop: 12,
  },
  riskSummary: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 13,
    alignItems: "center",
  },
  riskCount: {
    fontSize: 23,
    fontWeight: "900",
  },
  riskLabel: {
    fontSize: 10,
    fontWeight: "800",
    marginTop: 4,
  },
  sectionHeader: {
    marginTop: 25,
    marginBottom: 12,
  },
  riskCard: {
    padding: 14,
    marginBottom: 11,
  },
  riskCardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  riskTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  riskIcon: {
    height: 42,
    width: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  riskTitleInfo: {
    flex: 1,
  },
  riskName: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "900",
  },
  riskRoad: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  severityBadge: {
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  severityText: {
    fontSize: 10,
    fontWeight: "900",
  },
  riskDetails: {
    flexDirection: "row",
    gap: 18,
    marginTop: 15,
    paddingBottom: 12,
  },
  riskDetailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  riskDetailText: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "700",
  },
  riskFooter: {
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  verification: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  verificationText: {
    fontSize: 10,
    fontWeight: "800",
  },
  segmentNumber: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "900",
  },
  emptyCard: {
    alignItems: "center",
    padding: 25,
  },
  emptyTitle: {
    color: C.navy,
    fontWeight: "900",
    marginTop: 10,
  },
  emptyDescription: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
  },
  reminderCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 11,
    padding: 14,
    backgroundColor: C.paleBlue,
    borderRadius: 13,
    marginTop: 16,
    marginBottom: 19,
  },
  reminderTitle: {
    color: C.navy,
    fontSize: 12,
    fontWeight: "900",
  },
  reminderText: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 4,
  },
  backButton: {
    alignItems: "center",
    padding: 14,
  },
  backText: {
    color: C.blue,
    fontSize: 12,
    fontWeight: "900",
  },
  demoNote: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
    marginTop: 5,
  },
});
