import { useState, useEffect } from 'react'
import { supabase } from '../../../lib/supabase'
import { StyleSheet, View, Alert, ScrollView, ImageBackground } from 'react-native'
import { Button, Input } from '@rneui/themed'
import { Session } from '@supabase/supabase-js'
import { useAuth } from '@/src/providers/AuthProvider'
import Avatar from '@/src/components/Avatar'
import React from 'react'

export default function ProfileScreen() {

  const { session } = useAuth();

  const [loading, setLoading] = useState(true)
  const [username, setUsername] = useState('')
  const [fullName, setFullName] = useState('');
  const [website, setWebsite] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')

  useEffect(() => {
    if (session) getProfile()
  }, [session])

  async function getProfile() {
    try {
      setLoading(true)
      if (!session?.user) throw new Error('No user on the session!')

      const { data, error, status } = await supabase
        .from('profiles')
        .select(`username, website, avatar_url, full_name`)
        .eq('id', session?.user.id)
        .single()
      if (error && status !== 406) {
        throw error
      }

      if (data) {
        setUsername(data.username)
        setWebsite(data.website)
        setAvatarUrl(data.avatar_url)
        setFullName(data.full_name)
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  async function updateProfile({
    username,
    website,
    avatar_url,
    full_name
  }: {
    username: string
    website: string
    avatar_url: string
    full_name: string
  }) {
    try {
      setLoading(true)
      if (!session?.user) throw new Error('No user on the session!')

      const updates = {
        id: session?.user.id,
        username,
        website,
        avatar_url,
        full_name,
        updated_at: new Date(),
      }

      const { error } = await supabase.from('profiles').upsert(updates)

      if (error) {
        throw error
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  const bg = "https://images.unsplash.com/photo-1547623641-d2c56c03e2a7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODJ8fHdoaXRlJTIwYmclMjAzZCUyMHRleHR1cmV8ZW58MHx8MHx8fDA%3D"

  return (
    <ImageBackground
    source={{ uri: bg }}
    style={styles.background}
    >
      <ScrollView style={styles.container}>
        <View style={{ alignSelf: 'center' }}>
          <Avatar
            size={200}
            url={avatarUrl}
            onUpload={(url: string) => {
              setAvatarUrl(url)
              updateProfile({ username, website, avatar_url: url, full_name: fullName })
            }}
          />
        </View>

        <View style={[styles.verticallySpaced, styles.mt20]}>
          <Input
            label="Email"
            labelStyle={{ textAlign: 'center', color: '#fff', marginBottom: 10 }}
            inputStyle={{  color: '#000', textAlign: 'center', paddingRight: 10 }}
            inputContainerStyle={{ backgroundColor: '#fff', borderRadius: 20, paddingLeft: 15 }}
            value={session?.user?.email}
            disabled
          />
        </View>
        <View style={[styles.verticallySpaced, styles.space]}>
          <Input
            label="Full Name"
            labelStyle={{ textAlign: 'center', color: '#fff', marginBottom: 10 }}
            inputStyle={{  color: '#000', textAlign: 'center' }}
            inputContainerStyle={{ backgroundColor: '#fff', borderRadius: 20, paddingLeft: 15 }}
            value={fullName || ''}
            onChangeText={(text) => setFullName(text)}
          />
        </View>
        <View style={[styles.verticallySpaced, styles.space]}>
          <Input
            label="Username"
            labelStyle={{ textAlign: 'center', color: '#fff', marginBottom: 10 }}
            inputStyle={{  color: '#000', textAlign: 'center', paddingRight: 10 }}
            inputContainerStyle={{ backgroundColor: '#fff', borderRadius: 20, paddingLeft: 15 }}
            value={username || ''}
            onChangeText={(text) => setUsername(text)}
          />
        </View>
        <View style={[styles.verticallySpaced, styles.space]}>
          <Input
            label="Website"
            labelStyle={{ textAlign: 'center', color: '#fff', marginBottom: 10 }}
            inputStyle={{  color: '#000', textAlign: 'center', paddingRight: 10 }}
            inputContainerStyle={{ backgroundColor: '#fff', borderRadius: 20, paddingLeft: 15 }}
            value={website || ''}
            onChangeText={(text) => setWebsite(text)}
          />
        </View>

        <View style={[styles.verticallySpaced, styles.mt20, styles.spaces]}>
          <Button
            title={loading ? 'Loading ...' : 'Update'}
            onPress={() => updateProfile({ username, website, avatar_url: avatarUrl, full_name: fullName })}
            disabled={loading}
            style={{width: '90%'}}
          />
        </View>

        <View style={[styles.verticallySpaced, styles.spaces]}>
          <Button title="Sign Out" onPress={() => supabase.auth.signOut()} />
        </View>
      </ScrollView>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    padding: 12,
    backgroundColor: '#000',
    width: '85%',
    marginBottom: 30, 
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 10, // Primary shadow effect
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verticallySpaced: {
    paddingTop: 4,
    paddingBottom: 24,
    alignSelf: 'stretch',
  },
  mt20: {
    marginTop: 20,
  },
  space: {
    marginTop: -20
  },
  spaces: {
    marginTop: -5,
    width: '80%',
    paddingLeft: 60,
    marginBottom: 5
  }
})