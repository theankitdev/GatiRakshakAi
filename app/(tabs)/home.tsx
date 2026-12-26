
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  Screen,
  Card,
  SectionHeader,
} from "../../components/UI";
import { C } from "../../constants/theme";
import { useApp } from "../../context/AppContext";

// ------------------------------------------
// QUICK ACTION TILE
// ------------------------------------------

const ActionTile = ({
  icon,
  title,
  subtitle,
  color,
  background,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  color: string;
  background: string;
  onPress: () => void;
}) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.actionTile,
      { opacity: pressed ? 0.75 : 1 },
    ]}
  >
    <View style={[styles.actionIcon, { backgroundColor: background }]}>
      <Ionicons name={icon} size={25} color={color} />
    </View>

    <Text style={styles.actionTitle}>{title}</Text>
    <Text style={styles.actionSubtitle}>{subtitle}</Text>
  </Pressable>
);

// ------------------------------------------
// SMALL STAT CARD
// ------------------------------------------

const StatCard = ({
  icon,
  title,
  value,
  color,
  background,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string | number;
  color: string;
  background: string;
}) => (
  <View style={styles.statCard}>
    <View style={[styles.statIcon, { backgroundColor: background }]}>
      <Ionicons name={icon} size={20} color={color} />
    </View>

    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statTitle}>{title}</Text>
  </View>
);

// ------------------------------------------
// HOME SCREEN
// ------------------------------------------

export default function Home() {
  const { alerts, zones, speed } = useApp();

  const activeAlerts = alerts.filter(
    (item) => item.status === "Active"
  );

  // Demo values for frontend development.
  const speedLimit = 60;
  const deviceConnected = true;

  const actions = [
    {
      icon: "map-outline" as const,
      title: "Live Map",
      subtitle: "Track your route",
      color: C.blue,
      background: "#EAF2FF",
      route: "/(tabs)/map",
    },
    {
      icon: "speedometer-outline" as const,
      title: "Speed Monitor",
      subtitle: "Monitor speed",
      color: C.green,
      background: "#E8F8F0",
      route: "/speed-monitor",
    },
    {
      icon: "warning-outline" as const,
      title: "Report Hazard",
      subtitle: "Report road issues",
      color: C.red,
      background: "#FFF0F2",
      route: "/report-hazard",
    },
  ];

  return (
    <Screen contentStyle={styles.screenContent}>

      {/* HEADER */}

      <View style={styles.header}>
        <View style={styles.brandContainer}>
          <View style={styles.logo}>
            <Ionicons
              name="shield-checkmark"
              size={24}
              color="#FFFFFF"
            />
          </View>

          <View>
            <Text style={styles.brandName}>GatiRakshak AI</Text>
            <Text style={styles.brandSubtitle}>
              Intelligent Driver Safety
            </Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            style={styles.headerButton}
            onPress={() => router.push("/(tabs)/alerts" as any)}
          >
            <Ionicons
              name="notifications-outline"
              size={22}
              color={C.navy}
            />

            {activeAlerts.length > 0 && (
              <View style={styles.notificationDot} />
            )}
          </Pressable>

          <Pressable
            style={styles.avatar}
            onPress={() => router.push("/(tabs)/profile" as any)}
          >
            <Ionicons
              name="person"
              size={21}
              color={C.blue}
            />
          </Pressable>
        </View>
      </View>

      {/* GREETING */}

      <View style={styles.greeting}>
        <Text style={styles.greetingTitle}>
          Hello, Rohan 👋
        </Text>

        <Text style={styles.greetingSubtitle}>
          Your safety is our priority.
        </Text>
      </View>

      {/* DEVICE CONNECTION */}

      <View style={styles.deviceCard}>
        <View style={styles.deviceLeft}>
          <View style={styles.deviceIcon}>
            <Ionicons
              name="bluetooth"
              size={22}
              color={C.blue}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.deviceTitle}>
              Vehicle Device
            </Text>

            <Text style={styles.deviceSubtitle}>
              {deviceConnected
                ? "ESP32 connected · Demo mode"
                : "Device not connected"}
            </Text>
          </View>
        </View>

        <View style={styles.connectedBadge}>
          <View style={styles.connectedDot} />
          <Text style={styles.connectedText}>
            {deviceConnected ? "Connected" : "Offline"}
          </Text>
        </View>
      </View>

      {/* MAIN JOURNEY CARD */}

      <View style={styles.journeyCard}>
        <View style={styles.journeyTop}>
          <View style={{ flex: 1 }}>
            <View style={styles.journeyTag}>
              <View style={styles.journeyTagDot} />
              <Text style={styles.journeyTagText}>
                READY TO DRIVE
              </Text>
            </View>

            <Text style={styles.journeyTitle}>
              Ready for your{"\n"}next journey?
            </Text>

            <Text style={styles.journeySubtitle}>
              Start your trip and let GatiRakshak
              help you drive safer.
            </Text>
          </View>

          <View style={styles.journeyIllustration}>
            <Ionicons
              name="car-sport"
              size={55}
              color="#FFFFFF"
            />

            <View style={styles.journeyShield}>
              <Ionicons
                name="shield-checkmark"
                size={19}
                color="#1559CF"
              />
            </View>
          </View>
        </View>

        <Pressable
          onPress={() => router.push("/speed-monitor" as any)}
          style={({ pressed }) => [
            styles.startButton,
            { opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Ionicons
            name="navigate"
            size={19}
            color={C.blue}
          />

          <Text style={styles.startButtonText}>
            Start Journey
          </Text>

          <Ionicons
            name="arrow-forward"
            size={18}
            color={C.blue}
          />
        </Pressable>

        <Text style={styles.journeyFootnote}>
          GPS tracking and safety monitoring will begin.
        </Text>
      </View>

      {/* LIVE DRIVING PREVIEW */}

      <SectionHeader
        title="Driving Overview"
      />

      <View style={styles.drivingCard}>
        <View style={styles.drivingHeader}>
          <View>
            <Text style={styles.drivingLabel}>
              CURRENT SPEED
            </Text>

            <View style={styles.speedRow}>
              <Text style={styles.speedValue}>
                {speed}
              </Text>
              <Text style={styles.speedUnit}>km/h</Text>
            </View>
          </View>

          <View style={styles.speedSign}>
            <View style={styles.speedSignInner}>
              <Text style={styles.speedLimitValue}>
                {speedLimit}
              </Text>
              <Text style={styles.speedLimitText}>
                LIMIT
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.speedProgressBackground}>
          <View
            style={[
              styles.speedProgress,
              {
                width: `${Math.min(
                  (speed / speedLimit) * 100,
                  100
                )}%`,
                backgroundColor:
                  speed > speedLimit ? C.red : C.green,
              },
            ]}
          />
        </View>

        <View style={styles.drivingFooter}>
          <View style={styles.safeStatus}>
            <Ionicons
              name={
                speed > speedLimit
                  ? "alert-circle"
                  : "checkmark-circle"
              }
              size={17}
              color={
                speed > speedLimit
                  ? C.red
                  : C.green
              }
            />

            <Text
              style={[
                styles.safeStatusText,
                {
                  color:
                    speed > speedLimit
                      ? C.red
                      : C.green,
                },
              ]}
            >
              {speed > speedLimit
                ? "Speed limit exceeded"
                : "Within speed limit"}
            </Text>
          </View>

          <Text style={styles.demoText}>
            DEMO DATA
          </Text>
        </View>
      </View>

      {/* SAFETY SCORE */}

      <View style={styles.scoreCard}>
        <View style={styles.scoreLeft}>
          <Text style={styles.scoreLabel}>
            YOUR SAFETY SCORE
          </Text>

          <View style={styles.scoreNumberRow}>
            <Text style={styles.scoreValue}>98.2</Text>
            <Text style={styles.scorePercent}>%</Text>
          </View>

          <View style={styles.scoreGrowth}>
            <Ionicons
              name="trending-up"
              size={14}
              color="#8FFFC1"
            />

            <Text style={styles.scoreGrowthText}>
              0.5% from last journey
            </Text>
          </View>
        </View>

        <View style={styles.scoreBadge}>
          <Ionicons
            name="shield-checkmark"
            size={37}
            color="#8FFFC1"
          />
        </View>
      </View>

      {/* QUICK ACTIONS */}

      <SectionHeader title="Quick Actions" />

      <View style={styles.actionsRow}>
        {actions.map((item) => (
          <ActionTile
            key={item.title}
            icon={item.icon}
            title={item.title}
            subtitle={item.subtitle}
            color={item.color}
            background={item.background}
            onPress={() =>
              router.push(item.route as any)
            }
          />
        ))}
      </View>

      {/* SAFETY STATISTICS */}

      <SectionHeader title="Safety at a Glance" />

      <View style={styles.statsRow}>
        <StatCard
          icon="alert-circle"
          title="Active Alerts"
          value={activeAlerts.length}
          color={C.red}
          background="#FFF0F2"
        />

        <StatCard
          icon="map"
          title="Risk Zones"
          value={zones.length}
          color={C.purple}
          background="#F1EDFF"
        />
      </View>

      {/* ROAD SAFETY TIP */}

      <SectionHeader
        title="Road Safety Tips"
        action="View All"
      />

      <Pressable style={styles.tipCard}>
        <View style={styles.tipImage}>
          <Ionicons
            name="car-sport"
            size={37}
            color={C.blue}
          />
        </View>

        <View style={styles.tipContent}>
          <View style={styles.tipTag}>
            <Text style={styles.tipTagText}>
              SAFETY TIP
            </Text>
          </View>

          <Text style={styles.tipTitle}>
            Follow posted speed limits
          </Text>

          <Text style={styles.tipDescription}>
            Reduce speed gradually before curves
            and junctions.
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={19}
          color={C.muted}
        />
      </Pressable>

      {/* RECENT ACTIVITY */}

      <SectionHeader
        title="Recent Activity"
        action="See All"
        onAction={() =>
          router.push("/(tabs)/alerts" as any)
        }
      />

      <Card style={styles.activityCard}>
        {alerts.slice(0, 3).map((alert, index) => {
          const resolved = alert.status === "Resolved";
          const high = alert.severity === "High";

          const color = resolved
            ? C.green
            : high
            ? C.red
            : C.amber;

          return (
            <View key={alert.id}>
              <View style={styles.activityRow}>
                <View
                  style={[
                    styles.activityIcon,
                    {
                      backgroundColor: resolved
                        ? "#E8F8F0"
                        : high
                        ? "#FFF0F2"
                        : "#FFF5E5",
                    },
                  ]}
                >
                  <Ionicons
                    name={
                      resolved
                        ? "checkmark-circle"
                        : "warning"
                    }
                    size={20}
                    color={color}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.activityTitle}>
                    {alert.title}
                  </Text>

                  <Text style={styles.activitySubtitle}>
                    {alert.subtitle}
                  </Text>

                  <Text style={styles.activityTime}>
                    {alert.time}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: color },
                  ]}
                />
              </View>

              {index < Math.min(alerts.length, 3) - 1 && (
                <View style={styles.activityDivider} />
              )}
            </View>
          );
        })}

        {alerts.length === 0 && (
          <Text style={styles.emptyText}>
            No recent alerts. Enjoy your safe journey!
          </Text>
        )}
      </Card>

      <Text style={styles.footerText}>
        GatiRakshak AI · Drive Smart. Stay Safe.
      </Text>

    </Screen>
  );
}

// ------------------------------------------
// STYLES
// ------------------------------------------

const styles = StyleSheet.create({
  screenContent: {
    paddingHorizontal: 16,
    paddingTop: 9,
    paddingBottom: 30,
  },

  // Header

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  logo: {
    width: 43,
    height: 43,
    backgroundColor: C.blue,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  brandName: {
    fontSize: 17,
    fontWeight: "900",
    color: C.navy,
  },

  brandSubtitle: {
    fontSize: 10,
    color: C.muted,
    marginTop: 3,
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  headerButton: {
    width: 39,
    height: 39,
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },

  notificationDot: {
    position: "absolute",
    top: 7,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: C.red,
  },

  avatar: {
    width: 39,
    height: 39,
    borderRadius: 20,
    backgroundColor: "#EAF2FF",
    justifyContent: "center",
    alignItems: "center",
  },

  // Greeting

  greeting: {
    marginBottom: 17,
  },

  greetingTitle: {
    fontSize: 23,
    fontWeight: "900",
    color: C.navy,
  },

  greetingSubtitle: {
    color: C.muted,
    fontSize: 12,
    marginTop: 4,
  },

  // Device

  deviceCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 15,
    padding: 12,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  deviceLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },

  deviceIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#EAF2FF",
    justifyContent: "center",
    alignItems: "center",
  },

  deviceTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: C.navy,
  },

  deviceSubtitle: {
    fontSize: 10,
    color: C.muted,
    marginTop: 3,
  },

  connectedBadge: {
    backgroundColor: "#E8F8F0",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  connectedDot: {
    width: 7,
    height: 7,
    backgroundColor: C.green,
    borderRadius: 5,
  },

  connectedText: {
    color: C.green,
    fontSize: 10,
    fontWeight: "800",
  },

  // Journey card

  journeyCard: {
    backgroundColor: "#1559CF",
    borderRadius: 21,
    padding: 17,
    marginBottom: 17,
    overflow: "hidden",
  },

  journeyTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  journeyTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },

  journeyTagDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: "#8FFFC1",
  },

  journeyTagText: {
    color: "#BFE1FF",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },

  journeyTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    lineHeight: 29,
    fontWeight: "900",
  },

  journeySubtitle: {
    color: "#D5E6FF",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 8,
    maxWidth: 205,
  },

  journeyIllustration: {
    width: 85,
    height: 85,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.13)",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 5,
  },

  journeyShield: {
    position: "absolute",
    right: -3,
    bottom: -3,
    backgroundColor: "#FFFFFF",
    width: 31,
    height: 31,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  startButton: {
    height: 48,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 18,
  },

  startButtonText: {
    color: C.blue,
    fontSize: 14,
    fontWeight: "900",
  },

  journeyFootnote: {
    textAlign: "center",
    color: "#D5E6FF",
    fontSize: 9,
    marginTop: 10,
  },

  // Driving overview

  drivingCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    padding: 15,
    marginBottom: 16,
  },

  drivingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  drivingLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: C.muted,
    letterSpacing: 1,
  },

  speedRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: 5,
  },

  speedValue: {
    color: C.navy,
    fontSize: 40,
    fontWeight: "900",
  },

  speedUnit: {
    color: C.muted,
    fontSize: 12,
    marginLeft: 5,
    fontWeight: "700",
  },

  speedSign: {
    width: 72,
    height: 72,
    borderWidth: 6,
    borderColor: "#D52E3E",
    borderRadius: 38,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  speedSignInner: {
    alignItems: "center",
  },

  speedLimitValue: {
    color: C.navy,
    fontSize: 26,
    fontWeight: "900",
  },

  speedLimitText: {
    color: C.muted,
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 1,
  },

  speedProgressBackground: {
    height: 7,
    backgroundColor: "#EDF1F7",
    borderRadius: 5,
    marginTop: 16,
    overflow: "hidden",
  },

  speedProgress: {
    height: 7,
    borderRadius: 5,
  },

  drivingFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },

  safeStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  safeStatusText: {
    fontSize: 11,
    fontWeight: "800",
  },

  demoText: {
    fontSize: 8,
    color: C.muted,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  // Safety score

  scoreCard: {
    backgroundColor: "#102E63",
    borderRadius: 17,
    padding: 16,
    marginBottom: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  scoreLeft: {
    flex: 1,
  },

  scoreLabel: {
    color: "#BFD6F5",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },

  scoreNumberRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: 4,
  },

  scoreValue: {
    color: "#FFFFFF",
    fontSize: 35,
    fontWeight: "900",
  },

  scorePercent: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
  },

  scoreGrowth: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 2,
  },

  scoreGrowthText: {
    color: "#8FFFC1",
    fontSize: 10,
    fontWeight: "700",
  },

  scoreBadge: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.13)",
    justifyContent: "center",
    alignItems: "center",
  },

  // Quick actions

  actionsRow: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 8,
  },

  actionTile: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 3,
  },

  actionIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  actionTitle: {
    color: C.navy,
    fontSize: 10,
    fontWeight: "900",
    marginTop: 9,
    textAlign: "center",
  },

  actionSubtitle: {
    color: C.muted,
    fontSize: 8,
    marginTop: 4,
    textAlign: "center",
  },

  // Stats

  statsRow: {
    flexDirection: "row",
    gap: 11,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 15,
    padding: 14,
  },

  statIcon: {
    height: 37,
    width: 37,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  statValue: {
    color: C.navy,
    fontSize: 25,
    fontWeight: "900",
    marginTop: 9,
  },

  statTitle: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "700",
    marginTop: 3,
  },

  // Safety tip

  tipCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  tipImage: {
    width: 61,
    height: 65,
    backgroundColor: "#EAF2FF",
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },

  tipContent: {
    flex: 1,
  },

  tipTag: {
    alignSelf: "flex-start",
    backgroundColor: "#E8F8F0",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 5,
    marginBottom: 6,
  },

  tipTagText: {
    color: C.green,
    fontSize: 8,
    fontWeight: "900",
  },

  tipTitle: {
    color: C.navy,
    fontSize: 11,
    fontWeight: "900",
  },

  tipDescription: {
    color: C.muted,
    fontSize: 9,
    lineHeight: 14,
    marginTop: 4,
  },

  // Recent activity

  activityCard: {
    borderRadius: 16,
    padding: 13,
  },

  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 7,
  },

  activityIcon: {
    height: 38,
    width: 38,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  activityTitle: {
    color: C.navy,
    fontSize: 11,
    fontWeight: "800",
  },

  activitySubtitle: {
    color: C.muted,
    fontSize: 9,
    marginTop: 3,
  },

  activityTime: {
    color: "#9AA6B8",
    fontSize: 9,
    marginTop: 3,
  },

  activityDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 6,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
  },

  emptyText: {
    color: C.muted,
    textAlign: "center",
    fontSize: 11,
    padding: 12,
  },

  footerText: {
    textAlign: "center",
    color: C.muted,
    fontSize: 10,
    marginTop: 15,
    marginBottom: 5,
  },
});
