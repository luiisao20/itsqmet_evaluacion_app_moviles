import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Excercise1 from "./screens/Excercise1";
import Excercise2 from "./screens/Excercise2";
import Excercise3 from "./screens/Excercise3";
import Excercise4 from "./screens/Excercise4";
import Excercise5 from "./screens/Excercise5";
import Excercise6 from "./screens/Excercise6";
import Excercise7 from "./screens/Excercise7";
import Excercise8 from "./screens/Excercise8";
import Excercise9 from "./screens/Excercise9";
import Excercise10 from "./screens/Excercise10";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        {/* <Excercise1 /> */}
        {/* <Excercise2 /> */}
        {/* <Excercise3 /> */}
        {/* <Excercise4 /> */}
        {/* <Excercise5 /> */}
        {/* <Excercise6 /> */}
        {/* <Excercise7 /> */}
        {/* <Excercise8 /> */}
        {/* <Excercise9 /> */}
        <Excercise10 />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
