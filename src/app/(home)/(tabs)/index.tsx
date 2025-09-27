import { useAuth } from '@/src/providers/AuthProvider';
import { ChannelList } from 'stream-chat-expo';
import { Link, Redirect, router, Stack } from 'expo-router';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import React from 'react';

export default function MainTabScreen() {

    const { user } = useAuth();

    return (
        <>
            <Stack.Screen
                options={{
                    headerRight: () => (
                        <Link href={'/(home)/users'} asChild style={{ paddingRight: 20 }}>
                            <FontAwesome5 name="users" size={22} color="gray" />
                        </Link>
                    )
                }}
            />
            <ChannelList
                filters={{ members: { $in: [user?.id] }}}
                onSelect={(channel) => router.push(`/channel/${channel.cid}`)}
            />
        </>
    );
}