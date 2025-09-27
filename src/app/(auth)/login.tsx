import { useState } from 'react'
import React from 'react'
import { Alert, StyleSheet, View, Text, AppState, ImageBackground } from 'react-native'
import { supabase } from '../../lib/supabase'
import { Button, Input } from '@rneui/themed'
import AppLoading from 'expo-app-loading';
import { FlipInEasyX } from 'react-native-reanimated'

// Tells Supabase Auth to continuously refresh the session automatically if
// the app is in the foreground. When this is added, you will continue to receive
// `onAuthStateChange` events with the `TOKEN_REFRESHED` or `SIGNED_OUT` event
// if the user's session is terminated. This should only be registered once.
AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh()
  } else {
    supabase.auth.stopAutoRefresh()
  }
})

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function signInWithEmail() {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    })

    if (error) Alert.alert(error.message)
    setLoading(false)
  }

  async function signUpWithEmail() {
    setLoading(true)
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: email,
      password: password,
    })

    if (error) Alert.alert(error.message)
    if (!session) Alert.alert('Please check your inbox for email verification!')
    setLoading(false)
  }

  return (
    <ImageBackground
      source={require('./../../../assets/images/gradient.jpeg')}
      style={styles.background}
    >
      <View style={styles.container}>
        <View style={[styles.verticallySpaced]}>
          <Input
            label="Email"
            labelStyle={{ textAlign: 'center', color: '#000', marginBottom: 10 }}
            inputStyle={{ paddingLeft: 10, color: '#fff', paddingRight: 15 }}
            inputContainerStyle={{ backgroundColor: '#000', borderRadius: 20, paddingLeft: 15 }}
            leftIcon={{ type: 'font-awesome', name: 'envelope', color: '#fff' }}
            onChangeText={(text) => setEmail(text)}
            value={email}
            placeholder="email@address.com"
            autoCapitalize={'none'}
          />
        </View>
        <View style={styles.verticallySpaced}>
          <Input
            label="Password"
            labelStyle={{ textAlign: 'center', color: '#000', marginBottom: 10, marginTop: -5 }}
            inputStyle={{ paddingLeft: 10, color: '#fff', paddingRight: 15 }}
            inputContainerStyle={{ backgroundColor: '#000', borderRadius: 20, paddingLeft: 15 }}
            leftIcon={{ type: 'font-awesome', name: 'lock', color: '#fff' }}
            onChangeText={(text) => setPassword(text)}
            value={password}
            secureTextEntry={true}
            placeholder="Password"
            autoCapitalize={'none'}
          />
        </View>
        <View style={[styles.verticallySpaced, styles.btn]}>
          <Button title="Sign in" disabled={loading} onPress={() => signInWithEmail()} />
        </View>
        <View style={[styles.verticallySpaced, styles.btn]}>
          <Button title="Sign up" disabled={loading} onPress={() => signUpWithEmail()} />
        </View>
      </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#fff',
    width: '90%',
    borderRadius: 30
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verticallySpaced: {
    paddingTop: 4,
    paddingBottom: 4,
    borderRadius: 20
  },
  btn: {
    width: '70%',
    marginLeft: 45,
    paddingBottom: 10
  }
})