import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export default function App() {
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  return (
    <View style={styles.centerContainer}>
      <Modal
        onRequestClose={() => setModalVisible(false)}
        visible={modalVisible}
      >
        <View style={styles.centerContainer}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>This is a modal</Text>
            <Pressable
              style={styles.button}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.text}>Close modal</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Pressable style={styles.button} onPress={() => setModalVisible(true)}>
        <Text style={styles.text}>Show modal message</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 20,
  },
  modalText: {
    textAlign: "center",
    padding: 20,
    fontSize: 15,
  },
  button: {
    borderRadius: 10,
    backgroundColor: "aqua",
    padding: 20,
  },
  modalContainer: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: "#f0f0f0",
  },
});
