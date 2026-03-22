import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Add from "../screens/AddServiceScreen";
import Edit from "../screens/EditServiceScreen";
import Login from "../screens/LoginScreen";
import Detail from "../screens/ServiceDetailScreen";
import TabNav from "./TabNavigator";
import TransactionDetailScreen from "../screens/TransactionDetailScreen";
import AddCustomerScreen from '../screens/AddCustomerScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: "#ff4d79" },
                    headerTintColor: "#fff",
                    headerTitleStyle: { fontWeight: "bold" },
                }}
            >
                {/* Login screen */}
                <Stack.Screen
                    name="Login"
                    component={Login}
                    options={{ title: "Login" }}
                />

                {/* Tab Navigator */}
                <Stack.Screen
                    name="Tab"
                    component={TabNav}
                    options={{ headerShown: false }}
                />

                {/* Add Service */}
                <Stack.Screen
                    name="AddService"
                    component={Add}
                    options={{ title: "Add New Service" }}
                />

                {/* Detail Screen */}
                <Stack.Screen
                    name="Detail"
                    component={Detail}
                    options={{ title: "Service Detail" }}
                />

                {/* Edit Service */}
                <Stack.Screen
                    name="EditService"
                    component={Edit}
                    options={{ title: "Edit Service" }}
                />

                {/* Transaction Detail */}
                <Stack.Screen
                    name="TransactionDetailScreen"
                    component={TransactionDetailScreen}
                    options={{ title: "Transaction Detail" }}
                />

                {/* Add Customer */}
                <Stack.Screen
                    name="AddCustomerScreen"
                    component={AddCustomerScreen}
                    options={{ title: "Add Customer" }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
