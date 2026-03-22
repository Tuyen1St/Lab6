import { useEffect, useState } from "react";
import { Alert, Text, View } from "react-native";
import { Menu, MenuOption, MenuOptions, MenuTrigger } from "react-native-popup-menu";
import API from "../api/api";
import { getToken } from "../utils/storage";

export default function ServiceDetailScreen({ route, navigation }) {
    const { id } = route.params;
    const [service, setService] = useState(null);

    const load = async () => {
        const res = await API.get(`/services/${id}`);
        setService(res.data);
    };

    const deleteService = async () => {
        const token = await getToken();
        await API.delete(`/services/${id}`, { data: { token } });
        Alert.alert("Deleted");
        navigation.goBack();
    };

    const popupDelete = () => {
        Alert.alert(
            "Delete Service",
            "Are you sure?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", style: "destructive", onPress: deleteService }
            ]
        );
    };

    useEffect(() => { load(); }, []);

    if (!service) return null;

    return (
        <View style={{ flex: 1, padding: 20 }}>

            {/* --- Menu 3-dot ở góc phải --- */}
            <View style={{ position: "absolute", top: 10, right: 10 }}>
                <Menu>
                    <MenuTrigger>
                        <Text style={{ fontSize: 32, paddingHorizontal: 10 }}>⋮</Text>
                    </MenuTrigger>

                    <MenuOptions
                        customStyles={{
                            optionsContainer: {
                                padding: 10,
                                borderRadius: 10,
                                backgroundColor: "white",
                                width: 150
                            }
                        }}
                    >
                        <MenuOption
                            onSelect={() => navigation.navigate("EditService", { service })}
                        >
                            <Text style={{ padding: 10, fontSize: 16 }}>✏️ Edit</Text>
                        </MenuOption>

                        <MenuOption onSelect={popupDelete}>
                            <Text style={{ padding: 10, fontSize: 16, color: "red" }}>
                                🗑 Delete
                            </Text>
                        </MenuOption>
                    </MenuOptions>
                </Menu>
            </View>

            {/* --- Nội dung Service --- */}
            <Text style={{ fontSize: 18, marginTop: 50 }}>
                <Text style={{ fontWeight: "bold" }}>Service name: </Text>
                {service.name}
            </Text>

            <Text style={{ fontSize: 16 }}>
                <Text style={{ fontWeight: "bold" }}>Price: </Text>
                {service.price} đ
            </Text>

            <Text style={{ fontSize: 16 }}>
                <Text style={{ fontWeight: "bold" }}>Creator: </Text>
                {service.creator}
            </Text>

            <Text style={{ fontSize: 16 }}>
                <Text style={{ fontWeight: "bold" }}>Time: </Text>
                {service.createdAt}
            </Text>

            <Text style={{ fontSize: 16 }}>
                <Text style={{ fontWeight: "bold" }}>Final update: </Text>
                {service.updatedAt}
            </Text>
        </View>
    );
}
