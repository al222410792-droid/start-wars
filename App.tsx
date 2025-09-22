import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SwNavigator } from './src/navigator/SwNavigator';

const App = () => {
    return (
        <NavigationContainer>
            <SwNavigator/>
        </NavigationContainer>
    );
}

export default App;