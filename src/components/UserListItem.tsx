import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { useChatContext } from 'stream-chat-expo'
import { useAuth } from '../providers/AuthProvider';
import { router } from 'expo-router';

export default function UserListItem({ user }) {

    const { client } = useChatContext();
    const { user: me } = useAuth();

    const onPress = async () => {
        const channel = client.channel('messaging', {
            members: [me?.id, user.id]
        });
        await channel.watch();
        router.replace(`/(home)/channel/${channel.cid}`);
    };

    return (
        <Pressable
            onPress={onPress} 
            style={{
                padding: 10,
                marginTop: 5,
                marginBottom: 8,
                borderRadius: 10,
                width: '95%',
                alignSelf: 'center',
                height: 50,
                backgroundColor: 'white',
                shadowColor: '#000', // Shadow color
                shadowOffset: { width: 0, height: 4 }, // Shadow offset
                shadowOpacity: 0.1, // Shadow opacity
                shadowRadius: 6, // Shadow radius
                // Alternative shadow for additional effect
                elevation: 6, // Android shadow equivalent
                // box-shadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)';
                // marginBottom: 20
            }}
        >
            <Text style={{ fontWeight: '600' }}>{ user.full_name }</Text>
        </Pressable>
    )
}