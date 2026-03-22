import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import API from "../api/api";
import { saveToken } from "../utils/storage";

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!phone || !password) {
      alert("Please enter phone and password");
      return;
    }

    setLoading(true);

    try {
      console.log("Sending:", { Phone: phone, password });
      const res = await API.post(
        "/auth",
        { phone, password },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Response:", res.data);

      if (res.data.token) {
        await saveToken(res.data.token);
        console.log("Token saved:", res.data.token);
        navigation.replace("Tab"); // navigate to Home
      } else {
        alert("Login failed: no token returned");
      }
    } catch (err) {
      console.log("Login error:", err.response?.data || err.message);
      alert("Login failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Phone"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.btn} onPress={login} disabled={loading}>
        <Text style={styles.btnText}>{loading ? "Logging in..." : "Login"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 32, textAlign: "center", marginBottom: 30, color: "#e75480" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 10, marginBottom: 10 },
  btn: { backgroundColor: "#ff4d79", padding: 15, borderRadius: 10 },
  btnText: { color: "#fff", textAlign: "center", fontSize: 18 },
});
