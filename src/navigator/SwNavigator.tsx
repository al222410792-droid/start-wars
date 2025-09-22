import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { HomeScreen } from "../screens/HomeScreen";
import { SwScreen } from "../screens/SwScreen";
import { RootStackParams } from '../../navigator/SwNavigator';


export const SwNavigator = () => {

    const Stack = createStackNavigator<RootStackParams>();

    return(
        <Stack.Navigator
            initialRouteName="HomeScreen"
            screenOptions={{
                headerMode: "float",
                headerShown: false,
            }}
        >
            <Stack.Screen
                name="HomeScreen"
                component={ HomeScreen }
            />
            <Stack.Screen
                name="SwScreen"
                component={ SwScreen }
            />
        </Stack.Navigator>
    );
}