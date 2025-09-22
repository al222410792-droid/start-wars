import React from 'react';
import { View, Text, StyleSheet, Dimensions, Image, TouchableOpacity } from 'react-native';
import { NewSwList } from '../interfaces/SwInterfaces';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
    SwScreen: NewSwList;
    // add other screens here if needed
};

export const SwCard = ( { id, name, picture } : NewSwList ) => {

    const person: NewSwList = { id, name, picture };

    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const isLoading = false;

    
    const color = ['#FFD700', '#FFA500'];

    console.log(color);

    const widthWindows = Dimensions.get("window").width;
    const navigation = useNavigation();

    return(
        <TouchableOpacity
            onPress={ () => { navigation.navigate("SwScreen", person ) } }
        >
            <View
                style={{
                    ...style.containerCard,
                    width: widthWindows * 0.4,
                }}
            >
                <View
                    style={{
                        ...style.backGroundTop,
                        backgroundColor: (isLoading) ? 'yellow' : (color.length > 1) ? color[1] : color[0] 
                    }}
                />
                <View
                    style={{
                        ...style.backGroundBottom,
                        backgroundColor: (isLoading) ? 'gray' : color[0] 
                    }}
                />
                <Image
                    style={ style.sw }
                    source={ require('./../../assets/imagen starwars.jpg') }
                />
                <Text
                    style={ style.text }
                >
                    { `${name}` }
                    { `\n#${id}` }
                </Text>
                <Image
                    style={ style.sw }
                    source={{ uri: picture }}
                />
            </View>
        </TouchableOpacity>
    );
}

const style = StyleSheet.create({
    containerCard: {
        marginHorizontal: 10,
        height: 120,
        width: 120,
        marginBottom: 25,
        borderRadius: 20,
        overflow: "hidden"
    },
    backGroundTop:{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: "50%",
        backgroundColor: "yellow",
        transform: [
            { rotateX: "20deg" },
            { rotateY: "-45deg" },
            { scale: 2 }
        ]
    },
    backGroundBottom:{
        position: "absolute",
        top: "50%",
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "gray",
        transform: [
            { rotateX: "20deg" },
            { rotateY: "-45deg" },
            { scale: 2 }
        ]
    },
    person: {
        height: 75,
        width: 75,
        position: "absolute",
        right: -8,
        bottom: -5
    },
    text: {
        marginHorizontal: 10,
        color: "white",
        fontSize: 22
    },
    sw: {
        height: 110,
        width: 110,
        position: "absolute",
        bottom: -20,
        right: -20,
        opacity: 0.5
    }
});