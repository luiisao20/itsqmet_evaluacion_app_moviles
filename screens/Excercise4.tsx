import { View, StyleSheet, Text } from "react-native";
import React from "react";

const Excercise4 = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.box1}>Container 1</Text>
      <Text style={styles.box2}>Container 2</Text>
      <Text style={styles.box3}>Container 3</Text>
    </View>
  );
};

export default Excercise4;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#4660BB",
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  box1: {
    backgroundColor: "#FAF8F9",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 25,
    alignSelf: 'flex-end'
  },
  box2: {
    backgroundColor: "#8EB3DE",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 25,
    alignSelf: 'flex-start'
  },
  box3: {
    backgroundColor: "#79778C",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 25,
    alignSelf: 'center'
  },
});
