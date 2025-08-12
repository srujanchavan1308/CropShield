import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './HomeScreen';
import FertilizerCalculator from './FertilizerCalculator';

import PestsDiseasesScreen from './PestsDiseases';
import CultivationTipsScreen from './CultivationTipsScreen'; // Add this import

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();


const StackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="FertilizerCalculator" component={FertilizerCalculator} />
      <Stack.Screen name="PestsDiseases" component={PestsDiseasesScreen} />
      <Stack.Screen name="CultivationTips" component={CultivationTipsScreen}  />
    </Stack.Navigator>

    
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="CropShield" component={StackNavigator} />
        <Tab.Screen name="FertilizerCalculator" component={FertilizerCalculator} />
        <Tab.Screen name="PestsDiseases" component={PestsDiseasesScreen} />
      </Tab.Navigator>
    </NavigationContainer>
    
  );
};

const BottomTabs = () => {

  return (

    <Tab.Navigator>
      <Tab.Screen 
        name="Your Crops" 
        component={HomeScreen}
        options={{
          tabBarIcon: () => <Icon name="spa" size={35} color="green"  />
        }}
      />
      <Tab.Screen 
        name="Community" 
        component={HomeScreen} 
        options={{
          tabBarIcon: () => <Icon name="group" size={35} color="green" />
        }}  
      />
      <Tab.Screen 
        name="Dukaan" 
        component={HomeScreen}
        options={{
          tabBarIcon: () => <Icon name="store" size={35} color="green" />
        }}  
      />
      <Tab.Screen 
        name="You" 
        component={HomeScreen}
        options={{
          tabBarIcon: () => <Icon name="person" size={35} color="green" />
        }}  
      />
      
    </Tab.Navigator>
  );
};
export default App;