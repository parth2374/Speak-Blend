import { Redirect, Stack } from 'expo-router';
import { useAuth } from '@/src/providers/AuthProvider';
import React from 'react';

export default function AuthLayout() {

    const { user } = useAuth();

    if (user) {
        return <Redirect href="/(home)" />;
    }

    return <Stack screenOptions={{ headerShown: false }} />;
}