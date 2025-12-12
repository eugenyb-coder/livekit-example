import { useEffect, useRef, useState } from "react";

import { StyleSheet, Text, View, TextInput, Button } from "react-native";
import { router } from "expo-router";
import { getToken } from "@/api/getToke";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Animated, { FadeInUp } from "react-native-reanimated";

export default function PreJoinPage() {
  const [name, setName] = useState<string | null>(null);
  const [roomName, setRoomName] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem("name").then((value) => {
      if (value) {
        setName(value);
      }
    });
    AsyncStorage.getItem("roomName").then((value) => {
      if (value) {
        setRoomName(value);
      }
    });
  }, []);

  const getTokenData = async () => {
    if (!name) return;
    AsyncStorage.setItem("name", name);
    if (roomName) {
      AsyncStorage.setItem("roomName", roomName);
    }
    const data = await getToken(roomName ?? undefined, name);

    if (data) {
      router.push({
        pathname: "/room",
        params: { roomName: data.roomName, token: data.participantToken, name },
      });
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View
        entering={FadeInUp.delay(300).springify()}
        style={styles.box}
      >
        <Text style={styles.label}>Name</Text>
        <TextInput
          placeholder="Name"
          value={name ?? ""}
          onChangeText={setName}
        />
      </Animated.View>
      <Animated.View
        entering={FadeInUp.delay(400).springify()}
        style={styles.box}
      >
        <Text style={styles.label}>Room Name</Text>
        <TextInput
          placeholder="Room Name"
          value={roomName ?? ""}
          onChangeText={setRoomName}
        />
      </Animated.View>
      <Animated.View
        entering={FadeInUp.delay(500).springify()}
        style={styles.box}
      >
        <Button disabled={name === ""} title="Connect" onPress={getTokenData} />
      </Animated.View>

      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  box: {
    width: "100%",
    marginVertical: 20,
  },
  input: {
    width: "100%",
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  spacer: {
    height: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
