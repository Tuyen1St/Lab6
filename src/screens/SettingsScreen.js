import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SettingsScreen({ navigation }) {
    const handleLogout = async () => {
        await AsyncStorage.removeItem("token");
        navigation.replace("Login");
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 20,
    },
    logoutBtn: {
        backgroundColor: "#ff4d79",
        padding: 15,
        borderRadius: 8,
        marginTop: 20,
    },
    logoutText: {
        textAlign: "center",
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
});
