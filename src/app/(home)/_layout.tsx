import ChatProvider from "@/src/providers/ChatProvider";
import { Redirect, Stack } from "expo-router";
import React from "react";
import { useAuth } from "@/src/providers/AuthProvider";

export default function HomeLayout() {

    const { user } = useAuth();

    if (!user) {
        return <Redirect href="/(auth)/login" />;
    }

    return (
        <ChatProvider>
            <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack>
        </ChatProvider>  
    );
}