
import React, { useState } from "react";
import {
  Text,
  View,
  Switch,
  Pressable,
  Alert,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Screen, H, Card } from "../../components/UI";
import { C } from "../../constants/theme";

export default function Profile() {
  const [speedAlerts, setSpeedAlerts] = useState(true);
  const [riskAlerts, setRiskAlerts] = useState(true);
  const [emailReports, setEmailReports] = useState(false);

  const settings = [
    {
      title: "Speed alerts",
      description: "Get notified when speed exceeds the limit",
      icon: "speedometer-outline" as const,
      value: speedAlerts,
      onChange: setSpeedAlerts,
    },
    {
      title: "Risk-zone alerts",
      description: "Warnings for restricted and high-risk zones",
      icon: "warning-outline" as const,
      value: riskAlerts,
      onChange: setRiskAlerts,
    },
    {
      title: "Email reports",
      description: "Receive journey reports through email",
      icon: "mail-outline" as const,
      value: emailReports,
      onChange: setEmailReports,
    },
  ];

  const menuItems = [
    {
      title: "Journey summary",
      subtitle: "View your recent driving activity",
      icon: "car-outline" as const,
      route: "/journey-summary",
    },
    {
      title: "Device information",
      subtitle: "View connected safety device details",
      icon: "bluetooth-outline" as const,
      route: "/device-status",
    },
  ];

  return (
    <Screen contentStyle={styles.container}>
      <H
        title="Profile & Settings"
        subtitle="Manage your driver account and preferences"
      />

      {/* Profile card */}
      <Card style={styles.profileCard}>
        <View style={styles.profileTop}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>RS</Text>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.name}>Rohan Sharma</Text>
            <Text style={styles.email}>rohan@example.com</Text>
            <View style={styles.driverBadge}>
              <Ionicons name="car-sport" size={12} color={C.blue} />
              <Text style={styles.driverBadgeText}>Demo Driver</Text>
            </View>
          </View>

          <View style={styles.verifiedIcon}>
            <Ionicons name="shield-checkmark" size={20} color={C.green} />
          </View>
        </View>

        <View style={styles.profileDivider} />

        <View style={styles.profileStats}>
          <View style={styles.profileStat}>
            <Text style={styles.statValue}>98.2%</Text>
            <Text style={styles.statLabel}>Safety score</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.profileStat}>
            <Text style={styles.statValue}>Demo</Text>
            <Text style={styles.statLabel}>Account status</Text>
          </View>
        </View>
      </Card>

      {/* Notification settings */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Notification settings</Text>
          <Text style={styles.sectionSubtitle}>
            Choose which alerts you want to receive
          </Text>
        </View>
      </View>

      <Card style={styles.settingsCard}>
        {settings.map((item, index) => (
          <View key={item.title}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIcon}>
                  <Ionicons name={item.icon} size={19} color={C.blue} />
                </View>

                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>{item.title}</Text>
                  <Text style={styles.settingDescription}>
                    {item.description}
                  </Text>
                </View>
              </View>

              <Switch
                value={item.value}
                onValueChange={item.onChange}
                trackColor={{ false: C.border, true: C.blue }}
                thumbColor="#FFFFFF"
              />
            </View>

            {index !== settings.length - 1 && (
              <View style={styles.settingDivider} />
            )}
          </View>
        ))}
      </Card>

      {/* Account activity */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Your activity</Text>
          <Text style={styles.sectionSubtitle}>
            Access your driving information
          </Text>
        </View>
      </View>

      <Card style={styles.menuCard}>
        {menuItems.map((item, index) => (
          <View key={item.title}>
            <Pressable
              onPress={() => router.push(item.route as any)}
              style={({ pressed }) => [
                styles.menuRow,
                pressed && { opacity: 0.65 },
              ]}
            >
              <View style={styles.menuIcon}>
                <Ionicons name={item.icon} size={20} color={C.blue} />
              </View>

              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color={C.muted}
              />
            </Pressable>

            {index !== menuItems.length - 1 && (
              <View style={styles.settingDivider} />
            )}
          </View>
        ))}
      </Card>

      {/* App information */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>About the application</Text>
      </View>

      <Pressable
        onPress={() =>
          Alert.alert(
            "GatiRakshak AI",
            "GatiRakshak AI is a road speed-safety hackathon prototype designed to promote safer driving through intelligent speed monitoring and road-risk alerts.\n\nVersion 1.0 · Demo build",
          )
        }
        style={({ pressed }) => [
          styles.aboutCard,
          pressed && { opacity: 0.7 },
        ]}
      >
        <View style={styles.aboutIcon}>
          <Ionicons name="shield-checkmark" size={23} color={C.blue} />
        </View>

        <View style={styles.aboutText}>
          <Text style={styles.menuTitle}>About GatiRakshak AI</Text>
          <Text style={styles.menuSubtitle}>
            App version and information
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={18} color={C.muted} />
      </Pressable>

      <View style={styles.footer}>
        <Ionicons name="shield-checkmark" size={15} color={C.green} />
        <Text style={styles.footerText}>
          Drive safe. Reach safe.
        </Text>
        <Text style={styles.version}>Version 1.0 · Demo</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 35,
  },
  profileCard: {
    padding: 17,
    marginTop: 8,
  },
  profileTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  avatar: {
    width: 59,
    height: 59,
    borderRadius: 30,
    backgroundColor: C.paleBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: C.blue,
    fontSize: 20,
    fontWeight: "900",
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    color: C.navy,
    fontSize: 17,
    fontWeight: "900",
  },
  email: {
    color: C.muted,
    fontSize: 12,
    marginTop: 4,
  },
  driverBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 5,
    backgroundColor: C.paleBlue,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 5,
    marginTop: 8,
  },
  driverBadgeText: {
    color: C.blue,
    fontSize: 10,
    fontWeight: "800",
  },
  verifiedIcon: {
    width: 34,
    height: 34,
    borderRadius: 18,
    backgroundColor: C.paleGreen,
    alignItems: "center",
    justifyContent: "center",
  },
  profileDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 17,
  },
  profileStats: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileStat: {
    flex: 1,
  },
  statValue: {
    color: C.navy,
    fontSize: 17,
    fontWeight: "900",
  },
  statLabel: {
    color: C.muted,
    fontSize: 11,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 35,
    backgroundColor: C.border,
    marginHorizontal: 15,
  },
  sectionHeader: {
    marginTop: 25,
    marginBottom: 12,
  },
  sectionTitle: {
    color: C.navy,
    fontSize: 16,
    fontWeight: "900",
  },
  sectionSubtitle: {
    color: C.muted,
    fontSize: 11,
    marginTop: 4,
  },
  settingsCard: {
    paddingHorizontal: 14,
    paddingVertical: 2,
  },
  settingRow: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  settingLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  settingIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: C.paleBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "800",
  },
  settingDescription: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  settingDivider: {
    height: 1,
    backgroundColor: C.border,
  },
  menuCard: {
    paddingHorizontal: 14,
    paddingVertical: 2,
  },
  menuRow: {
    minHeight: 73,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: C.paleBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "800",
  },
  menuSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  aboutCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  aboutIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: C.paleBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  aboutText: {
    flex: 1,
  },
  footer: {
    alignItems: "center",
    marginTop: 28,
    gap: 6,
  },
  footerText: {
    color: C.navy,
    fontSize: 12,
    fontWeight: "800",
  },
  version: {
    color: C.muted,
    fontSize: 10,
  },
});
