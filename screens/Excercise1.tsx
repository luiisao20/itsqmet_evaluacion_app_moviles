import { View, Text, Pressable, StyleSheet } from "react-native";
import React, { useState } from "react";

const Excercise1 = () => {
  const nums: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
  const [odd, setOdd] = useState<number[]>([]);
  const [even, setEven] = useState<number[]>([]);
  const convertArrays = () => {
    nums.map((element) => {
      if (element % 2 === 0) setEven((prev) => [...prev, element]);
      else setOdd((prev) => [...prev, element]);
    });
  };
  return (
    <View style={styles.container}>
      <Text>Ejercicio 1</Text>
      <Text>Vector: {nums.join(", ")}</Text>
      <Pressable style={styles.button} onPress={convertArrays}>
        <Text style={styles.textButton}>Clasificar</Text>
      </Pressable>
      <Text>Numeros pares: {even.join(", ")}</Text>
      <Text>Numeros impares: {odd.join(", ")}</Text>
    </View>
  );
};

export default Excercise1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: "flex",
    gap: 20,
    justifyContent: "center",
    alignContent: "center",
  },
  button: {
    backgroundColor: "blue",
    padding: 4,
    borderRadius: 10,
  },
  textButton: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 20,
  },
});
