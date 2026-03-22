import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View } from "react-native";
import HomeScreen from "../screens/HomeScreen";
import TransactionsScreen from "../screens/TransactionsScreen";
import CustomersScreen from "../screens/CustomerScreen";
import SettingsScreen from "../screens/SettingsScreen.js";

function Placeholder() {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>Coming soon...</Text>
        </View>
    );
}

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: true,
                headerStyle: { backgroundColor: "#ff4d79" },
                headerTintColor: "#fff",
                headerTitleStyle: { fontWeight: "bold" },

                tabBarActiveTintColor: "#ff4d79",
                tabBarInactiveTintColor: "#aaa",
                tabBarStyle: {
                    height: 70,
                    paddingBottom: 10,
                    paddingTop: 10,
                    backgroundColor: "white",
                    borderTopWidth: 1,
                    borderTopColor: "#eee",
                },
            }}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeScreen}
                options={{ title: "Home" }}
            />

            <Tab.Screen
                name="TransactionsTab"
                component={TransactionsScreen}
                options={{ title: "Transactions" }}
            />

            <Tab.Screen
                name="CustomersTab"
                component={CustomersScreen}
                options={{ title: "Customers" }}
            />

            <Tab.Screen
                name="SettingsTab"
                component={SettingsScreen}
                options={{ title: "Settings" }}
            />
        </Tab.Navigator>
    );
}
