import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import API from "../api/api";
import { getToken } from "../utils/storage";

export default function EditServiceScreen({ route, navigation }) {
    const { service } = route.params;

    const [name, setName] = useState(service.name);
    const [price, setPrice] = useState(String(service.price));

    const update = async () => {
        const token = await getToken();
        await API.put(`/services/${service._id}`, {
            name, price, token
        });
        alert("Updated!");
        navigation.goBack();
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
                onPress={update}
                style={{ backgroundColor: "#ff4d79", padding: 15 }}
            >
                <Text style={{ color: "#fff", textAlign: "center" }}>Update</Text>
            </TouchableOpacity>
        </View>
    );
}
