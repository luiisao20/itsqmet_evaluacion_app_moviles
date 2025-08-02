import { View, StyleSheet } from "react-native";
import React from "react";

const Excercise10 = () => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.box1} />
      <View style={styles.box2} />
      <View style={styles.box3} />
    </View>
  );
};

export default Excercise10;

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: "#4660BB",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  box1: {
    backgroundColor: "#FAF8F9",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
    width: "20%",
    height: "10%",
  },
  box2: {
    backgroundColor: "#8EB3DE",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
    width: "20%",
    height: "10%",
    position: "relative",
    top: "5%",
  },
  box3: {
    backgroundColor: "#79778C",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
    width: "20%",
    height: "10%",
  },
});
