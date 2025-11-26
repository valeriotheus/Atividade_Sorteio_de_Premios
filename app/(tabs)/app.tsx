import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";

export default function App() {
  const [numero, setNumero] = useState<number | null>(null);
  
  const premios: Record<number, { nome: string; img: any }> = {
    1: { nome: "Garrafa", img: require("/assets/P1.png") },
    2: { nome: "Capinha de Celular", img: require("/assets/P2.png") },
    3: { nome: "Teclado", img: require("/assets/P3.png") },
    4: { nome: "Mochila", img: require("/assets/P4.png") },
    5: { nome: "Tênis", img: require("/assets/P5.png") },
  };
  

  function sortear() {
    const n = Math.floor(Math.random() * 5) + 1;
    setNumero(n);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎲 Sorteio de Prêmios</Text>

      <TouchableOpacity style={styles.botao} onPress={sortear}>
        <Text style={styles.textoBotao}>Sortear</Text>
      </TouchableOpacity>

      {numero && (
        <View style={styles.resultado}>
          <Text style={styles.numero}>Número sorteado: {numero}</Text>
          <Text style={styles.premio}>Prêmio: {premios[numero].nome}</Text>

          <Image
            source={premios[numero].img}
            style={styles.img}
            resizeMode="contain"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },
  botao: {
    backgroundColor: "#4CAF50",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  resultado: {
    marginTop: 40,
    alignItems: "center",
  },
  numero: {
    fontSize: 22,
    marginBottom: 10,
  },
  premio: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  img: {
    width: 200,
    height: 200,
  },
});
