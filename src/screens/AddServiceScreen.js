import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import API from "../api/api";
import { getToken } from "../utils/storage";

export default function AddServiceScreen({ navigation }) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const addService = async () => {
        const token = await getToken();

        try {
            await API.post("/services", {
                name, price, token
            });

            alert("Added!");
            navigation.goBack();
        } catch (err) {
            alert("Failed");
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text>Service name *</Text>
            <TextInput
                value={name}
                onChangeText={setName}
                style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
            />

            <Text>Price *</Text>
            <TextInput
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
            />

            <TouchableOpacity
                style={{ backgroundColor: "#ff4d79", padding: 15, borderRadius: 10 }}
                onPress={addService}
            >
                <Text style={{ color: "#fff", textAlign: "center" }}>Add</Text>
            </TouchableOpacity>
        </View>
    );
}
