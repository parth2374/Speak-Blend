import { useState, useEffect } from "react";
import { FlatList, Text } from "react-native";
import { supabase } from "@/src/lib/supabase";
import { useAuth } from "@/src/providers/AuthProvider";
import UserListItem from "@/src/components/UserListItem";
import React from "react";

export default function UsersScreen() {
    const [users, setUsers] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        const fetchUsers = async () => {
            let { data: profiles, error } = await supabase
                .from('profiles')
                .select('*')
                .neq('id', user.id);

            setUsers(profiles);
        };
        fetchUsers();
    }, []);

    return (
        <FlatList
            style={{
                
            }}
            data={users}
            contentContainerStyle={{ backgroundColor: '#fff', height: '100%' }}
            renderItem={({ item }) => <UserListItem user={item} /> }
        />
    )
}