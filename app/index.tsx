import { Redirect } from "expo-router";
import { registerGlobals } from '@livekit/react-native';

registerGlobals();

export default function Index() {
  return <Redirect href="/pre-join" />;
}
