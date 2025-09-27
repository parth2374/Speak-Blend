import { Tabs } from "expo-router"
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import React from "react";

export default function TabsNavigator() {
    return (
        <Tabs options={{}}>
            <Tabs.Screen
                name="index"
                options={{ title: 'Chats', tabBarIcon: ({ size, color }) => (<MaterialIcons name="chat" size={size} color={color} />)}}
            />
            <Tabs.Screen
                name="profile"
                options={{ title: 'Profile', tabBarIcon: ({ color }) => (<FontAwesome5 name="user-alt" size={21} color={color} />)}}
            />
        </Tabs>
    )
}