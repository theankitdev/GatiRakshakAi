
import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Screen, H, Card, Btn } from "../components/UI";
import { C } from "../constants/theme";

export default function DeviceStatus() {
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [deviceName, setDeviceName] = useState("GatiRakshak ESP32");
  const [lastConnected, setLastConnected] = useState("Not connected yet");

  const connectDevice = () => {
    if (connecting) return;

    setConnecting(true);

    setTimeout(() => {
      setConnecting(false);
      setConnected(true);
      setLastConnected("Just now");

      Alert.alert(
        "Device connected",
        "GatiRakshak safety device connected successfully in demo mode."
      );
    }, 1500);
  };

  const disconnectDevice = () => {
    Alert.alert(
      "Disconnect device?",
      "Are you sure you want to disconnect the safety device?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Disconnect",
          style: "destructive",
          onPress: () => {
            setConnected(false);
            setLastConnected("Disconnected");
          },
        },
      ]
    );
  };

  return (
    <Screen contentStyle={styles.container}>
      <H
        title="Device Status"
        subtitle="Manage your GatiRakshak safety device"
      />

      {/* Connection status */}
      <Card style={styles.deviceCard}>
        <View style={styles.deviceVisual}>
          <View
            style={[
              styles.deviceOuter,
              {
                backgroundColor: connected ? C.paleGreen : C.paleBlue,
              },
            ]}
          >
            <View
              style={[
                styles.deviceInner,
                {
                  backgroundColor: connected ? C.green : C.blue,
                },
              ]}
            >
              <Ionicons name="bluetooth" size={42} color="#FFFFFF" />
            </View>
          </View>

          <View
            style={[
              styles.connectionBadge,
              {
                backgroundColor: connected ? C.paleGreen : C.paleAmber,
              },
            ]}
          >
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor: connected ? C.green : C.amber,
                },
              ]}
            />
            <Text
              style={[
                styles.connectionText,
                {
                  color: connected ? C.green : C.amber,
                },
              ]}
            >
              {connected ? "CONNECTED" : "NOT CONNECTED"}
            </Text>
          </View>
        </View>

        <Text style={styles.deviceTitle}>{deviceName}</Text>
        <Text style={styles.deviceSubtitle}>
          ESP32-based vehicle safety module
        </Text>

        <View style={styles.deviceDetails}>
          <Detail label="Device ID" value="GR-ESP32-001" />
          <Detail label="Connection" value="Bluetooth (Demo)" />
          <Detail label="Last connected" value={lastConnected} />
        </View>

        {connecting ? (
          <View style={styles.connectingBox}>
            <ActivityIndicator color={C.blue} />
            <Text style={styles.connectingText}>
              Connecting to device...
            </Text>
          </View>
        ) : connected ? (
          <Btn
            title="Disconnect device"
            outline
            onPress={disconnectDevice}
          />
        ) : (
          <Btn
            title="Connect device"
            onPress={connectDevice}
            icon="bluetooth"
          />
        )}
      </Card>

      {/* Device health */}
      <Text style={styles.sectionTitle}>Device health</Text>

      <Card style={styles.healthCard}>
        <HealthRow
          icon="battery-full"
          title="Battery level"
          value={connected ? "85%" : "Demo · 85%"}
          color={C.green}
          background={C.paleGreen}
        />

        <View style={styles.divider} />

        <HealthRow
          icon="radio"
          title="Signal strength"
          value={connected ? "Strong" : "Demo · Strong"}
          color={C.blue}
          background={C.paleBlue}
        />

        <View style={styles.divider} />

        <HealthRow
          icon="location"
          title="GPS module"
          value={connected ? "Available (Demo)" : "Not verified"}
          color={C.amber}
          background={C.paleAmber}
        />

        <View style={styles.divider} />

        <HealthRow
          icon="hardware-chip"
          title="Controller"
          value={connected ? "Ready (Demo)" : "Not connected"}
          color={connected ? C.green : C.muted}
          background={connected ? C.paleGreen : C.bg}
        />
      </Card>

      {/* Device features */}
      <Text style={styles.sectionTitle}>Device capabilities</Text>

      <Card style={styles.featuresCard}>
        <Feature
          icon="speedometer-outline"
          title="Speed monitoring"
          description="Monitor vehicle speed against applicable limits."
        />

        <Feature
          icon="warning-outline"
          title="Road risk warnings"
          description="Receive alerts before entering risky road zones."
        />

        <Feature
          icon="shield-checkmark-outline"
          title="Speed safety assistance"
          description="Demonstrate overspeed warning and limiting workflows."
        />

        <Feature
          icon="navigate-outline"
          title="GPS location"
          description="Support location-aware road safety information."
        />
      </Card>

      {/* Help */}
      <Text style={styles.sectionTitle}>Need help?</Text>

      <Pressable
        onPress={() =>
          Alert.alert(
            "Device pairing help",
            "1. Turn on your GatiRakshak device.\n\n2. Enable Bluetooth on your phone.\n\n3. Keep the device nearby.\n\n4. Tap Connect device.\n\nNote: Actual Bluetooth discovery and pairing will be added during hardware integration."
          )
        }
        style={styles.helpCard}
      >
        <View style={styles.helpIcon}>
          <Ionicons name="help-circle-outline" size={22} color={C.blue} />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.helpTitle}>How to connect your device?</Text>
          <Text style={styles.helpSubtitle}>
            View pairing instructions and troubleshooting
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={18} color={C.muted} />
      </Pressable>

      <Text style={styles.demoNote}>
        Demo interface only. Bluetooth discovery, ESP32 communication,
        battery readings and GPS hardware status are not connected yet.
      </Text>
    </Screen>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

function HealthRow({
  icon,
  title,
  value,
  color,
  background,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string;
  color: string;
  background: string;
}) {
  return (
    <View style={styles.healthRow}>
      <View style={[styles.healthIcon, { backgroundColor: background }]}>
        <Ionicons name={icon} size={19} color={color} />
      </View>

      <Text style={styles.healthTitle}>{title}</Text>
      <Text style={styles.healthValue}>{value}</Text>
    </View>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.featureRow}>
      <View style={styles.featureIcon}>
        <Ionicons name={icon} size={20} color={C.blue} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 35,
  },
  deviceCard: {
    padding: 19,
    alignItems: "center",
    marginTop: 8,
  },
  deviceVisual: {
    alignItems: "center",
    marginBottom: 17,
  },
  deviceOuter: {
    height: 125,
    width: 125,
    borderRadius: 65,
    alignItems: "center",
    justifyContent: "center",
  },
  deviceInner: {
    height: 88,
    width: 88,
    borderRadius: 46,
    alignItems: "center",
    justifyContent: "center",
  },
  connectionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 13,
  },
  statusDot: {
    height: 7,
    width: 7,
    borderRadius: 5,
  },
  connectionText: {
    fontSize: 10,
    fontWeight: "900",
  },
  deviceTitle: {
    color: C.navy,
    fontSize: 19,
    fontWeight: "900",
  },
  deviceSubtitle: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
  },
  deviceDetails: {
    width: "100%",
    backgroundColor: C.bg,
    borderRadius: 12,
    padding: 13,
    marginVertical: 17,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 7,
    gap: 10,
  },
  detailLabel: {
    color: C.muted,
    fontSize: 11,
  },
  detailValue: {
    color: C.navy,
    fontSize: 11,
    fontWeight: "800",
    textAlign: "right",
    flexShrink: 1,
  },
  connectingBox: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    padding: 13,
  },
  connectingText: {
    color: C.blue,
    fontSize: 12,
    fontWeight: "800",
  },
  sectionTitle: {
    color: C.navy,
    fontSize: 16,
    fontWeight: "900",
    marginTop: 24,
    marginBottom: 11,
  },
  healthCard: {
    paddingHorizontal: 14,
  },
  healthRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 13,
  },
  healthIcon: {
    height: 38,
    width: 38,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  healthTitle: {
    flex: 1,
    color: C.text,
    fontSize: 12,
    fontWeight: "700",
  },
  healthValue: {
    color: C.navy,
    fontSize: 10,
    fontWeight: "900",
    textAlign: "right",
  },
  divider: {
    height: 1,
    backgroundColor: C.border,
  },
  featuresCard: {
    padding: 15,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  featureIcon: {
    height: 39,
    width: 39,
    borderRadius: 11,
    backgroundColor: C.paleBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  featureTitle: {
    color: C.navy,
    fontSize: 12,
    fontWeight: "900",
  },
  featureDescription: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 4,
  },
  helpCard: {
    backgroundColor: C.card,
    borderRadius: 15,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  helpIcon: {
    height: 42,
    width: 42,
    borderRadius: 12,
    backgroundColor: C.paleBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  helpTitle: {
    color: C.navy,
    fontSize: 12,
    fontWeight: "900",
  },
  helpSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  demoNote: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
    marginTop: 18,
  },
});
