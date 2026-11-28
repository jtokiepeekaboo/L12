// Line 1-3: Brings in React and the Navigation tools you installed
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
// Line 4-6: Brings in your 3 screen pages so Navigation knows they exist
import Home from './Home.js';
import Add from './Add.js';
import Edit from './Edit.js';

// Line 8: Builds the "Stack" (the pile of screens)
const Stack = createNativeStackNavigator();

// Line 10: Creates the Navigation component
const Navigation = () => {
    return (
        // Line 12: The big magic box that remembers which page you are on
        <NavigationContainer>
            {/*<Stack.Navigator>*/}
            {/*Hides the ugly title bar*/}
            <Stack.Navigator screenOptions={{headerShown: false}}>
                {/* Line 15: Page 1 (Listed first, so the app opens here first!) */}
                <Stack.Screen name = 'Home' component={Home} />
                {/* Line 16: Page 2 (Opens when we say navigate('Add')) */}
                <Stack.Screen name = 'Add' component={Add} />
                {/* Line 17: Page 3 (Opens when we say navigate('Edit')) */}
                <Stack.Screen name = 'Edit' component={Edit} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
// Line 22: Shares Navigation so App.js can use it
export default Navigation;