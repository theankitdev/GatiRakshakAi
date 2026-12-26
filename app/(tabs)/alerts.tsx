
import React from "react";
import {
  Text,
  View,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Screen, H, Card } from "../../components/UI";
import { useApp } from "../../context/AppContext";
import { C } from "../../constants/theme";

export default function Alerts() {
  const { alerts, resolve } = useApp();

  const activeAlerts = alerts.filter((a) => a.status === "Active");
  const resolvedAlerts = alerts.filter((a) => a.status === "Resolved");

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case "High":
        return {
          color: C.red,
          background: C.paleRed,
          icon: "alert-circle" as const,
        };
      case "Medium":
        return {
          color: C.amber,
          background: C.paleAmber,
          icon: "warning" as const,
        };
      default:
        return {
          color: C.green,
          background: C.paleGreen,
          icon: "checkmark-circle" as const,
        };
    }
  };

  return (
    <Screen contentStyle={styles.container}>
      <H
        title="Alerts & Warnings"
        subtitle="Stay informed about road conditions"
      />

      {/* Summary */}
      <View style={styles.summaryRow}>
        <Card style={styles.summaryCard}>
          <View style={[styles.summaryIcon, { backgroundColor: C.paleRed }]}>
            <Ionicons name="alert-circle" size={21} color={C.red} />
          </View>
          <Text style={styles.summaryNumber}>{activeAlerts.length}</Text>
          <Text style={styles.summaryLabel}>Active alerts</Text>
        </Card>

        <Card style={styles.summaryCard}>
          <View style={[styles.summaryIcon, { backgroundColor: C.paleGreen }]}>
            <Ionicons name="checkmark-done-circle" size={21} color={C.green} />
          </View>
          <Text style={styles.summaryNumber}>{resolvedAlerts.length}</Text>
          <Text style={styles.summaryLabel}>Reviewed</Text>
        </Card>
      </View>

      {/* Active alerts */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Active notifications</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{activeAlerts.length}</Text>
        </View>
      </View>

      {activeAlerts.length === 0 ? (
        <Card style={styles.emptyCard}>
          <View style={styles.emptyIcon}>
            <Ionicons name="shield-checkmark" size={30} color={C.green} />
          </View>
          <Text style={styles.emptyTitle}>You're all caught up!</Text>
          <Text style={styles.emptyText}>
            There are no active alerts at the moment.
          </Text>
        </Card>
      ) : (
        activeAlerts.map((a) => {
          const severity = getSeverityStyle(a.severity);

          return (
            <Card key={a.id} style={styles.alertCard}>
              <View style={styles.alertTop}>
                <View
                  style={[
                    styles.alertIcon,
                    { backgroundColor: severity.background },
                  ]}
                >
                  <Ionicons
                    name={severity.icon}
                    size={22}
                    color={severity.color}
                  />
                </View>

                <View style={styles.alertTitleContainer}>
                  <Text style={styles.alertTitle}>{a.title}</Text>
                  <Text style={styles.alertTime}>{a.time}</Text>
                </View>

                <View
                  style={[
                    styles.severityBadge,
                    { backgroundColor: severity.background },
                  ]}
                >
                  <Text style={{ color: severity.color, fontSize: 10, fontWeight: "900" }}>
                    {a.severity}
                  </Text>
                </View>
              </View>

              <Text style={styles.alertDescription}>{a.subtitle}</Text>

              <View style={styles.alertFooter}>
                <View style={styles.activeStatus}>
                  <View style={styles.activeDot} />
                  <Text style={styles.activeText}>Active</Text>
                </View>

                <Pressable
                  onPress={() => resolve(a.id)}
                  style={({ pressed }) => [
                    styles.reviewButton,
                    pressed && { opacity: 0.7 },
                  ]}
                >
                  <Ionicons name="checkmark-circle-outline" size={16} color={C.blue} />
                  <Text style={styles.reviewText}>Mark as reviewed</Text>
                </Pressable>
              </View>
            </Card>
          );
        })
      )}

      {/* Resolved alerts */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Previously reviewed</Text>
        <Text style={styles.historyCount}>{resolvedAlerts.length} alerts</Text>
      </View>

      {resolvedAlerts.length === 0 ? (
        <Card style={styles.historyEmpty}>
          <Ionicons name="time-outline" size={22} color={C.muted} />
          <Text style={styles.historyEmptyText}>
            Reviewed alerts will appear here.
          </Text>
        </Card>
      ) : (
        resolvedAlerts.map((a) => {
          const severity = getSeverityStyle(a.severity);

          return (
            <Card key={a.id} style={styles.resolvedCard}>
              <View style={styles.alertTop}>
                <View
                  style={[
                    styles.alertIcon,
                    { backgroundColor: severity.background },
                  ]}
                >
                  <Ionicons
                    name={severity.icon}
                    size={21}
                    color={severity.color}
                  />
                </View>

                <View style={styles.alertTitleContainer}>
                  <Text style={styles.alertTitle}>{a.title}</Text>
                  <Text style={styles.alertTime}>{a.time}</Text>
                </View>

                <View style={styles.resolvedBadge}>
                  <Ionicons name="checkmark" size={12} color={C.green} />
                  <Text style={styles.resolvedText}>Reviewed</Text>
                </View>
              </View>

              <Text style={styles.alertDescription}>{a.subtitle}</Text>
            </Card>
          );
        })
      )}

      <Text style={styles.footerNote}>
        Notifications shown here are simulated demo alerts.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 30,
  },
  summaryRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  summaryCard: {
    flex: 1,
    padding: 15,
  },
  summaryIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  summaryNumber: {
    color: C.navy,
    fontSize: 25,
    fontWeight: "900",
  },
  summaryLabel: {
    color: C.muted,
    fontSize: 12,
    marginTop: 3,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 12,
    gap: 9,
  },
  sectionTitle: {
    color: C.navy,
    fontSize: 16,
    fontWeight: "900",
  },
  countBadge: {
    backgroundColor: C.paleRed,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  countText: {
    color: C.red,
    fontSize: 11,
    fontWeight: "900",
  },
  historyCount: {
    color: C.muted,
    fontSize: 11,
    marginLeft: "auto",
  },
  alertCard: {
    padding: 15,
    marginBottom: 11,
  },
  alertTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  alertIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  alertTitleContainer: {
    flex: 1,
  },
  alertTitle: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "900",
  },
  alertTime: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  severityBadge: {
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  alertDescription: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 13,
    marginBottom: 12,
  },
  alertFooter: {
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  activeStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  activeDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: C.red,
  },
  activeText: {
    color: C.red,
    fontSize: 11,
    fontWeight: "800",
  },
  reviewButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 5,
  },
  reviewText: {
    color: C.blue,
    fontSize: 11,
    fontWeight: "900",
  },
  emptyCard: {
    alignItems: "center",
    padding: 25,
  },
  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: C.paleGreen,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  emptyTitle: {
    color: C.navy,
    fontSize: 15,
    fontWeight: "900",
  },
  emptyText: {
    color: C.muted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
  },
  resolvedCard: {
    padding: 14,
    marginBottom: 10,
    opacity: 0.85,
  },
  resolvedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: C.paleGreen,
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 7,
  },
  resolvedText: {
    color: C.green,
    fontSize: 9,
    fontWeight: "900",
  },
  historyEmpty: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    padding: 15,
  },
  historyEmptyText: {
    color: C.muted,
    fontSize: 12,
  },
  footerNote: {
    color: C.muted,
    fontSize: 10,
    textAlign: "center",
    marginTop: 20,
  },
});
