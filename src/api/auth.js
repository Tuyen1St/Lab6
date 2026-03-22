import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "./api";

export async function login(phone, password) {
  const res = await api.post("/auth", { phone, password });
  const { token } = res.data;
  await AsyncStorage.setItem("token", token);
  return res.data;
}

export async function logout() {
  await AsyncStorage.removeItem("token");
}
