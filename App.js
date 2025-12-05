import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import Screens
import LoginScreen from './screens/LoginScreen';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="List" // <--- UBAH DARI "Login" MENJADI "List"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0A0A0A',
            elevation: 0, 
            shadowOpacity: 0, 
          },
          headerTintColor: '#FFD700',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="List" 
          component={ListScreen} 
          options={{ title: 'DESTINASI MEWAH' }} 
        />
        <Stack.Screen 
          name="Detail" 
          component={DetailScreen} 
          options={({ route }) => ({ 
            title: route.params.wisataItem.nama,
            headerTitleStyle: { color: '#FFD700', fontWeight: 'bold' } 
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}