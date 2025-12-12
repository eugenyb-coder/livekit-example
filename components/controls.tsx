import { Button, Pressable, StyleSheet, Text, View } from "react-native";

export default function Controls({
  isMuted,
  toggleMute,
  onEndCall,
}: {
  isMuted: boolean;
  toggleMute: () => void;
  onEndCall: () => void;
}) {
  return (
    <View style={styles.container}>
      <Pressable style={[styles.buttonStyle, isMuted && styles.mutedButtonStyle]} onPress={toggleMute}>
        <Text style={styles.buttonText}>{isMuted ? "Unmute" : "Mute"}</Text>
      </Pressable>
      <Pressable style={styles.buttonStyle} onPress={onEndCall}>
        <Text style={styles.buttonText}>Leave Call</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 10,
    marginHorizontal: 10,
    backgroundColor: "lightgray",
    borderRadius: 10,
    justifyContent: "space-evenly",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
  },
  buttonStyle: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: "lightblue",
  },
  mutedButtonStyle: {
    backgroundColor: "lightcoral",
  },
});
