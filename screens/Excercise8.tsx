import { View, StyleSheet, Text } from "react-native";
import React from "react";

const Excercise8 = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.box1}>Container 1</Text>
      <Text style={styles.box2}>Container 2</Text>
      <Text style={styles.box3}>Container 3</Text>
    </View>
  );
};

export default Excercise8;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#4660BB",
    flex: 1,
    flexDirection: "column",
    alignItems: 'center',
    justifyContent: 'center'
  },
  box1: {
    backgroundColor: "#FAF8F9",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
  },
  box2: {
    backgroundColor: "#8EB3DE",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
  },
  box3: {
    backgroundColor: "#79778C",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
  },
});
