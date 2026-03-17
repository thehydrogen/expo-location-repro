import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import * as Location from "expo-location";
import { useEffect, useState } from "react";

export default function App() {
  const [location, setLocation] = useState(null);

  function processLocation(location) {
    console.log("processLocation");

    setLocation(location);
  }

  const [subscription, setSubscription] = useState(null);

  async function handleLocation() {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      return;
    }

    console.log("handleloc");

    // we can (hopefully?) safely assume that the user is already
    // within the city since they shouldn't be able to set origin to
    // 'current-pos' otherwise

    const sub = await Location.watchPositionAsync(
      {
        accuracy: Location.LocationAccuracy.High,
        timeInterval: 5000,
        distanceInterval: 10,
      },
      (loc) => processLocation(loc),
      (err) => console.error(err),
    );

    setSubscription(sub);
  }

  useEffect(() => {
    handleLocation();

    return () => {
      subscription?.remove();

      setSubscription(null);
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text>Lat: {location?.coords?.latitude}</Text>
      <Text>Lng: {location?.coords?.longitude}</Text>

      <Text>Change custom location on your iOS simulator to see error</Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
