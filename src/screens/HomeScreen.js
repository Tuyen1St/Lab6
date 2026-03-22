import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import API from "../api/api";

export default function HomeScreen({ navigation }) {
    const [services, setServices] = useState([]);

    const loadServices = async () => {
        const res = await API.get("/services");
        setServices(res.data);
    };

    useEffect(() => {
        loadServices();
    }, []);

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
                Danh sách dịch vụ
            </Text>

            <FlatList
                data={services}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => navigation.navigate("Detail", { id: item._id })}
                        style={{
                            backgroundColor: "#fff",
                            padding: 15,
                            borderRadius: 10,
                            marginBottom: 10,
                            borderWidth: 1,
                            borderColor: "#ddd"
                        }}
                    >
                        <Text style={{ fontSize: 16 }}>{item.name}</Text>
                        <Text style={{ fontSize: 14, color: "#777" }}>{item.price} đ</Text>
                    </TouchableOpacity>
                )}
            />

            <TouchableOpacity
                style={{
                    position: "absolute",
                    bottom: 30, right: 30,
                    backgroundColor: "#ff4d79",
                    padding: 20, borderRadius: 50
                }}
                onPress={() => navigation.navigate("AddService")}
            >
                <Text style={{ color: "white", fontWeight: "bold" }}>+</Text>
            </TouchableOpacity>
        </View>
    );
}