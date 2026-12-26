
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Platform,
} from "react-native";
import MapView, {
  Marker,
  Polyline,
  PROVIDER_GOOGLE,
} from "react-native-maps";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Screen, H, Btn, Card } from "../../components/UI";
import { useApp } from "../../context/AppContext";
import { useLocation } from "../../hooks/useLocation";
import { C } from "../../constants/theme";

// ------------------------------------------
// MAP SCREEN
// ------------------------------------------

export default function Map() {
  const { zones, speed, setSpeed } = useApp();
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const { coords, status, refresh } = useLocation();

  const speedLimit = 60;
  const isOverspeed = speed > speedLimit;

  // Keep existing demo location when GPS is unavailable.
  const latitude = coords?.latitude ?? 20.2961;
  const longitude = coords?.longitude ?? 85.8245;

  const region = {
    latitude,
    longitude,
    latitudeDelta: 0.045,
    longitudeDelta: 0.045,
  };

  const routeCoordinates = [
    { latitude: 20.288, longitude: 85.814 },
    { latitude: 20.292, longitude: 85.82 },
    { latitude: 20.2961, longitude: 85.8245 },
    { latitude: 20.301, longitude: 85.832 },
  ];

  const changeSpeed = (amount: number) => {
    setSpeed(Math.max(0, Math.min(130, speed + amount)));
  };

  return (
    <Screen contentStyle={styles.screenContent}>

      {/* HEADER */}

      <H
        title="Live Road Map"
        subtitle="Monitor your location and road conditions"
        right={
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        }
      />

      {/* FROM / TO INPUT FIELDS - UI ONLY */}

      <View style={styles.locationInputCard}>
        <View style={styles.locationInputRow}>
          <View style={styles.locationInputIndicator}>
            <View style={styles.fromDot} />
            <View style={styles.locationConnector} />
            <View style={styles.toDot} />
          </View>

          <View style={styles.locationInputFields}>
            <View style={styles.locationInputGroup}>
              <Text style={styles.locationInputLabel}>FROM</Text>
              <TextInput
                value={fromLocation}
                onChangeText={setFromLocation}
                placeholder="Enter starting location"
                placeholderTextColor={C.muted}
                style={styles.locationTextInput}
                returnKeyType="next"
              />
            </View>

            <View style={styles.locationInputDivider} />

            <View style={styles.locationInputGroup}>
              <Text style={styles.locationInputLabel}>TO</Text>
              <TextInput
                value={toLocation}
                onChangeText={setToLocation}
                placeholder="Enter destination"
                placeholderTextColor={C.muted}
                style={styles.locationTextInput}
                returnKeyType="done"
              />
            </View>
          </View>
        </View>
      </View>

      {/* MAP CONTAINER */}

      <View style={styles.mapContainer}>

        <MapView
          provider={Platform.OS === "android" ? PROVIDER_GOOGLE : undefined}
          style={StyleSheet.absoluteFill}
          initialRegion={region}
          region={region}
          showsUserLocation={!!coords}
          showsMyLocationButton={false}
          showsCompass
          toolbarEnabled={false}
          mapType="standard"
          loadingEnabled
        >

          {/* DEMO ROUTE */}

          <Polyline
            coordinates={routeCoordinates}
            strokeColor="#1769E8"
            strokeWidth={5}
            lineCap="round"
            lineJoin="round"
          />

          {/* RISK ZONES */}

          {zones.map((zone: any) => (
            <Marker
              key={zone.id}
              coordinate={{
                latitude: Number(zone.latitude),
                longitude: Number(zone.longitude),
              }}
              title={zone.title}
              description={`${zone.distance} · ${zone.severity}`}
              pinColor={
                zone.severity === "High"
                  ? "#E5485D"
                  : zone.severity === "Medium"
                  ? "#E99A28"
                  : "#16A36A"
              }
            />
          ))}

        </MapView>

        {/* MAP TOP LEFT STATUS */}

        <View style={styles.mapStatus}>
          <View style={styles.mapStatusIcon}>
            <Ionicons
              name="navigate"
              size={17}
              color={C.blue}
            />
          </View>

          <View>
            <Text style={styles.mapStatusTitle}>
              Your Location
            </Text>
            <Text style={styles.mapStatusSubtitle}>
              {coords ? "GPS tracking active" : "Demo location"}
            </Text>
          </View>
        </View>

        {/* REFRESH LOCATION */}

        <Pressable
          style={styles.refreshButton}
          onPress={refresh}
        >
          <Ionicons
            name="locate"
            size={22}
            color={C.blue}
          />
        </Pressable>

        {/* MAP BOTTOM LABEL */}

        <View style={styles.mapBottomBadge}>
          <Ionicons
            name="map"
            size={14}
            color="#FFFFFF"
          />
          <Text style={styles.mapBottomText}>
            ROAD SAFETY MAP
          </Text>
        </View>

      </View>

      {/* GPS INFORMATION */}

      <View style={styles.gpsCard}>
        <View style={styles.gpsLeft}>
          <View style={styles.gpsIcon}>
            <Ionicons name="radio-outline" size={20} color={C.blue} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.gpsTitle}>
              GPS Status
            </Text>

            <Text style={styles.gpsSubtitle}>
              {coords
                ? `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`
                : "Using sample coordinates"}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.gpsBadge,
            {
              backgroundColor: coords
                ? "#E8F8F0"
                : "#FFF5E5",
            },
          ]}
        >
          <View
            style={[
              styles.gpsDot,
              {
                backgroundColor: coords
                  ? C.green
                  : C.amber,
              },
            ]}
          />

          <Text
            style={[
              styles.gpsBadgeText,
              {
                color: coords
                  ? C.green
                  : C.amber,
              },
            ]}
          >
            {coords ? "GPS Active" : status}
          </Text>
        </View>
      </View>

      {/* MAP LEGEND */}

      <Card style={styles.legendCard}>
        <Text style={styles.legendHeading}>
          MAP LEGEND
        </Text>

        <View style={styles.legendRow}>
          <LegendItem color={C.green} title="Low Risk" />
          <LegendItem color={C.amber} title="Medium Risk" />
          <LegendItem color={C.red} title="High Risk" />
        </View>
      </Card>

      {/* CURRENT SPEED */}

      <View style={styles.speedCard}>
        <View style={styles.speedHeader}>
          <View>
            <Text style={styles.speedHeading}>
              CURRENT VEHICLE SPEED
            </Text>
            <Text style={styles.speedDescription}>
              Demo speed monitoring
            </Text>
          </View>

          <View
            style={[
              styles.speedStatus,
              {
                backgroundColor: isOverspeed
                  ? "#FFF0F2"
                  : "#E8F8F0",
              },
            ]}
          >
            <View
              style={[
                styles.speedStatusDot,
                {
                  backgroundColor: isOverspeed
                    ? C.red
                    : C.green,
                },
              ]}
            />

            <Text
              style={[
                styles.speedStatusText,
                {
                  color: isOverspeed
                    ? C.red
                    : C.green,
                },
              ]}
            >
              {isOverspeed ? "Overspeed" : "Safe"}
            </Text>
          </View>
        </View>

        <View style={styles.speedMain}>
          <View style={styles.speedNumberRow}>
            <Text style={styles.speedNumber}>
              {speed}
            </Text>

            <Text style={styles.speedUnit}>
              km/h
            </Text>
          </View>

          <View style={styles.speedLimitSign}>
            <Text style={styles.speedLimitNumber}>
              {speedLimit}
            </Text>
            <Text style={styles.speedLimitLabel}>
              LIMIT
            </Text>
          </View>
        </View>

        <View style={styles.speedTrack}>
          <View
            style={[
              styles.speedFill,
              {
                width: `${Math.min(
                  (speed / 130) * 100,
                  100
                )}%`,
                backgroundColor: isOverspeed
                  ? C.red
                  : C.green,
              },
            ]}
          />
        </View>

        <View style={styles.speedControls}>
          <Pressable
            onPress={() => changeSpeed(-5)}
            style={styles.speedButton}
          >
            <Ionicons
              name="remove"
              size={19}
              color={C.navy}
            />
            <Text style={styles.speedButtonText}>
              5 km/h
            </Text>
          </Pressable>

          <Text style={styles.demoLabel}>
            DEMO CONTROL
          </Text>

          <Pressable
            onPress={() => changeSpeed(5)}
            style={styles.speedButtonPrimary}
          >
            <Ionicons
              name="add"
              size={19}
              color="#FFFFFF"
            />
            <Text style={styles.speedButtonPrimaryText}>
              5 km/h
            </Text>
          </Pressable>
        </View>
      </View>

      {/* ROUTE RISK BUTTON */}

      <Pressable
        onPress={() => router.push("/route-preview" as any)}
        style={styles.routeButton}
      >
        <View style={styles.routeIcon}>
          <Ionicons
            name="warning"
            size={21}
            color={C.blue}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.routeTitle}>
            View Route Risks
          </Text>

          <Text style={styles.routeSubtitle}>
            Explore upcoming hazardous locations
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={21}
          color={C.muted}
        />
      </Pressable>

      <Btn
        title="Refresh My Location"
        icon="locate-outline"
        outline
        onPress={refresh}
      />

    </Screen>
  );
}

// ------------------------------------------
// LEGEND ITEM
// ------------------------------------------

function LegendItem({
  color,
  title,
}: {
  color: string;
  title: string;
}) {
  return (
    <View style={styles.legendItem}>
      <View
        style={[
          styles.legendDot,
          { backgroundColor: color },
        ]}
      />
      <Text style={styles.legendText}>
        {title}
      </Text>
    </View>
  );
}

// ------------------------------------------
// STYLES
// ------------------------------------------

const styles = StyleSheet.create({
  screenContent: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 30,
  },

  // Header

  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#E8F8F0",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  liveDot: {
    height: 7,
    width: 7,
    borderRadius: 5,
    backgroundColor: C.green,
  },

  liveText: {
    fontSize: 10,
    fontWeight: "900",
    color: C.green,
    letterSpacing: 0.5,
  },

  // From / To inputs (standalone UI only)

  locationInputCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.border,
    padding: 15,
    marginBottom: 13,
  },

  locationInputRow: {
    flexDirection: "row",
  },

  locationInputIndicator: {
    width: 22,
    alignItems: "center",
    paddingTop: 8,
  },

  fromDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: C.green,
  },

  locationConnector: {
    width: 2,
    height: 39,
    backgroundColor: C.border,
  },

  toDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: C.red,
  },

  locationInputFields: {
    flex: 1,
    marginLeft: 10,
  },

  locationInputGroup: {
    minHeight: 48,
    justifyContent: "center",
  },

  locationInputLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.8,
    marginBottom: 4,
  },

  locationTextInput: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "700",
    paddingVertical: 3,
  },

  locationInputDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 7,
  },

  // Map

  mapContainer: {
    height: 350,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#E5EAF2",
    marginBottom: 13,
  },

  mapStatus: {
    position: "absolute",
    top: 13,
    left: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    elevation: 4,
  },

  mapStatusIcon: {
    height: 34,
    width: 34,
    borderRadius: 10,
    backgroundColor: "#EAF2FF",
    justifyContent: "center",
    alignItems: "center",
  },

  mapStatusTitle: {
    fontSize: 11,
    fontWeight: "900",
    color: C.navy,
  },

  mapStatusSubtitle: {
    fontSize: 9,
    color: C.muted,
    marginTop: 3,
  },

  refreshButton: {
    position: "absolute",
    top: 13,
    right: 12,
    height: 42,
    width: 42,
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },

  mapBottomBadge: {
    position: "absolute",
    bottom: 12,
    left: 12,
    backgroundColor: "rgba(16,36,72,0.88)",
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  mapBottomText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.6,
  },

  // GPS

  gpsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: C.border,
    padding: 13,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  gpsLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
  },

  gpsIcon: {
    height: 39,
    width: 39,
    borderRadius: 12,
    backgroundColor: "#EAF2FF",
    justifyContent: "center",
    alignItems: "center",
  },

  gpsTitle: {
    color: C.navy,
    fontSize: 12,
    fontWeight: "900",
  },

  gpsSubtitle: {
    color: C.muted,
    fontSize: 9,
    marginTop: 4,
  },

  gpsBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 20,
  },

  gpsDot: {
    height: 7,
    width: 7,
    borderRadius: 5,
  },

  gpsBadgeText: {
    fontSize: 9,
    fontWeight: "800",
  },

  // Legend

  legendCard: {
    padding: 13,
    borderRadius: 15,
  },

  legendHeading: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
    marginBottom: 12,
  },

  legendRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  legendDot: {
    height: 9,
    width: 9,
    borderRadius: 5,
  },

  legendText: {
    color: C.navy,
    fontSize: 10,
    fontWeight: "700",
  },

  // Speed

  speedCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    borderWidth: 1,
    borderColor: C.border,
    padding: 16,
    marginTop: 5,
    marginBottom: 13,
  },

  speedHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  speedHeading: {
    color: C.navy,
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  speedDescription: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },

  speedStatus: {
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    paddingVertical: 6,
    gap: 5,
  },

  speedStatusDot: {
    height: 7,
    width: 7,
    borderRadius: 5,
  },

  speedStatusText: {
    fontSize: 10,
    fontWeight: "900",
  },

  speedMain: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },

  speedNumberRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },

  speedNumber: {
    color: C.navy,
    fontSize: 48,
    fontWeight: "900",
  },

  speedUnit: {
    color: C.muted,
    fontSize: 12,
    fontWeight: "700",
    marginLeft: 5,
  },

  speedLimitSign: {
    height: 67,
    width: 67,
    borderWidth: 5,
    borderColor: C.red,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
  },

  speedLimitNumber: {
    color: C.navy,
    fontSize: 25,
    fontWeight: "900",
  },

  speedLimitLabel: {
    color: C.muted,
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  speedTrack: {
    height: 7,
    backgroundColor: "#EDF1F7",
    borderRadius: 5,
    overflow: "hidden",
    marginTop: 15,
  },

  speedFill: {
    height: 7,
    borderRadius: 5,
  },

  speedControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 14,
  },

  speedButton: {
    height: 38,
    paddingHorizontal: 11,
    borderRadius: 11,
    backgroundColor: "#F1F4F9",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  speedButtonText: {
    color: C.navy,
    fontSize: 10,
    fontWeight: "800",
  },

  speedButtonPrimary: {
    height: 38,
    paddingHorizontal: 11,
    borderRadius: 11,
    backgroundColor: C.blue,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  speedButtonPrimaryText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "800",
  },

  demoLabel: {
    color: C.muted,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  // Route risks

  routeButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: C.border,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  routeIcon: {
    height: 41,
    width: 41,
    backgroundColor: "#EAF2FF",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  routeTitle: {
    color: C.navy,
    fontSize: 12,
    fontWeight: "900",
  },

  routeSubtitle: {
    color: C.muted,
    fontSize: 9,
    marginTop: 4,
  },
});
