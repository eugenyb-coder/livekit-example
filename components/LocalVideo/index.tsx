import React from "react";
import {
  isTrackReference,
  TrackReferenceOrPlaceholder,
  VideoTrack,
} from "@livekit/react-native";
import { Dimensions, StyleSheet, View } from "react-native";
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import {
  Directions,
  Gesture,
  GestureDetector,
} from "react-native-gesture-handler";

type LocalVideoProps = {
  localTrack: TrackReferenceOrPlaceholder;
};
const { width, height } = Dimensions.get("window");
const CAMERA_HEIGHT = height / 4;
const CAMERA_WIDTH = width / 3;

export const LocalVideo: React.FC<LocalVideoProps> = ({ localTrack }) => {
  const isLocalTrack = isTrackReference(localTrack);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const leftGesture = Gesture.Fling()
    .direction(Directions.LEFT)
    .onStart(() => {
      console.log("leftGesture onStart");
      translateX.value = withSpring(0);
    });

  const rightGesture = Gesture.Fling()
    .direction(Directions.RIGHT)
    .onStart(() => {
      translateX.value = withSpring(width - width / 3);
    });

  const topGesture = Gesture.Fling()
    .direction(Directions.UP)
    .onStart(() => {
      translateY.value = withSpring(-height + CAMERA_HEIGHT + 170);
    });

  const bottomGesture = Gesture.Fling()
    .direction(Directions.DOWN)
    .onStart(() => {
      translateY.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: CAMERA_WIDTH,
      height: CAMERA_HEIGHT,
      position: "absolute",
      bottom: 0,
      left: 0,
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    };
  });

  const gesture = Gesture.Exclusive(
    leftGesture,
    rightGesture,
    topGesture,
    bottomGesture
  );

  return (
    <GestureDetector gesture={gesture}>
      {isLocalTrack ? (
        <Animated.View collapsable={false} style={animatedStyle}>
          <VideoTrack
            trackRef={localTrack}
            style={{ width: CAMERA_WIDTH, height: CAMERA_HEIGHT }}
          />
        </Animated.View>
      ) : (
        <Animated.View collapsable={false} style={animatedStyle} />
      )}
    </GestureDetector>
  );
};

const styles = StyleSheet.create({});
