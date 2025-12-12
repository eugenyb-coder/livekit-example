import {
  Dimensions,
  StyleSheet,
  View,
  FlatList,
  ListRenderItem,
  Text,
} from "react-native";
import { useContext, useEffect, useLayoutEffect, useState } from "react";
import {
  AudioSession,
  LiveKitRoom,
  RoomContext,
  useTracks,
  TrackReferenceOrPlaceholder,
  VideoTrack,
  isTrackReference,
  registerGlobals,
  useRoom,
} from "@livekit/react-native";
import { Room, Track } from "livekit-client";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { SafeAreaView } from "react-native-safe-area-context";
import { router,
useNavigation } from "expo-router";

import Controls from "@/components/controls";
import { LocalVideo } from "@/components/LocalVideo";

registerGlobals();

export default function RoomPage() {
  const navigation = useNavigation();
  const { roomName, token, name } = useLocalSearchParams<{
    token: string;
    roomName: string;
    name: string;
  }>();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: roomName,
    });
  }, [roomName]);

  // Start the audio session first.
  useEffect(() => {
    let start = async () => {
      await AudioSession.startAudioSession();
    };

    start();
    return () => {
      AudioSession.stopAudioSession();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <LiveKitRoom
        serverUrl={process.env.EXPO_PUBLIC_LIVEKIT_URL}
        token={token}
        connect={true}
        options={{
          // Use screen pixel density to handle screens with differing densities.
          adaptiveStream: { pixelDensity: "screen" },
        }}
        audio={true}
        video={true}
      >
        <RoomView name={name} />
      </LiveKitRoom>
    </SafeAreaView>
  );
}

const RoomView = ({ name }: { name: string }) => {
  // Get all camera tracks.
  const [isMuted, setIsMuted] = useState(false);

  const room = useContext(RoomContext);

  const tracks = useTracks([Track.Source.Camera]);
  const localTrack = tracks.find(
    (track) => track.participant.identity === name
  );

  useEffect(() => {
    setIsMuted(room?.localParticipant.isMicrophoneEnabled ?? false);
  }, [room?.localParticipant.isMicrophoneEnabled]);

  const remoteTracks = tracks.filter(
    (track) => track.participant.identity !== name
  );
  const renderTrack: ListRenderItem<TrackReferenceOrPlaceholder> = ({
    item,
  }) => {
    // Check if the remote participant's microphone is muted
    const isMicrophoneMuted = item.participant.isMicrophoneEnabled;

    // Render using the VideoTrack component.
    if (isTrackReference(item)) {
      return (
        <View style={styles.participantContainer}>
          <VideoTrack trackRef={item} style={styles.participantView} />
          <View style={styles.participantInfo}>
            <Text style={styles.participantName}>
              {item.participant.identity}
            </Text>
            {isMicrophoneMuted && (
              <View style={styles.mutedBadge}>
                <Text style={styles.mutedText}>🔇 Muted</Text>
              </View>
            )}
          </View>
        </View>
      );
    } else {
      return <View style={styles.participantView} />;
    }
  };

  const toggleMute = () => {
    room?.localParticipant.setMicrophoneEnabled(!isMuted);
    setIsMuted((mute) => !mute);
  };

  const leaveRoom = () => {
    room?.disconnect();
    router.push("/pre-join");
  };

  return (
    <>
      <View style={styles.container}>
        <FlatList
          style={styles.list}
          contentContainerStyle={styles.listContent}
          data={remoteTracks}
          renderItem={renderTrack}
        />
        {localTrack && <LocalVideo localTrack={localTrack} />}
      </View>
      <Controls
        isMuted={isMuted}
        toggleMute={toggleMute}
        onEndCall={leaveRoom}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "stretch",
    justifyContent: "center",
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 10,
  },
  participantContainer: {
    position: "relative",
    marginBottom: 10,
  },
  participantView: {
    height: 300,
    borderRadius: 8,
  },
  participantInfo: {
    position: "absolute",
    bottom: 8,
    left: 8,
    right: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  participantName: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  mutedBadge: {
    backgroundColor: "rgba(255, 59, 48, 0.8)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  mutedText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});
