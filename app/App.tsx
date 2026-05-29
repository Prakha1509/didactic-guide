import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from './theme/colors';
import HomeScreen from './screens/HomeScreen';
import OrangeCapScreen from './screens/OrangeCapScreen';
import PurpleCapScreen from './screens/PurpleCapScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: colors.background.secondary,
            },
            headerTintColor: colors.primary.orange,
            headerTitleStyle: {
              fontWeight: 'bold',
              color: colors.text.primary,
            },
            cardStyle: {
              backgroundColor: colors.background.primary,
            },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="OrangeCap"
            component={OrangeCapScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="PurpleCap"
            component={PurpleCapScreen}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar barStyle="light-content" />
    </SafeAreaProvider>
  );
}