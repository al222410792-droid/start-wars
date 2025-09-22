import React from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator, TouchableOpacity } from 'react-native';

// If the file exists, ensure the path is correct. Otherwise, define RootStackParams here:
type RootStackParams = {
    SwScreen: { id: number; name: string; picture: string };
  
};
import { StackScreenProps } from '@react-navigation/stack';


interface Props extends StackScreenProps<RootStackParams,"SwScreen">{};

export const SwScreen = ( { navigation, route }: Props ) => {

    const { id, name, picture } = route.params;

    const { color, isLoading }: { color: string[]; isLoading: boolean } = { color: ['gray', 'pink'], isLoading: false };

    return(
        <View
            style={{ flex:1 }}
        >
            <View>
                <View
                    style={{ 
                        ...style.leftContainer,
                        backgroundColor: (isLoading) ? 'yellow' : (color.length > 1) ? color[1] : color[ 0 ]
                    }}
                />
                <View
                    style={{ 
                        ...style.rightContainer,
                        backgroundColor: (isLoading) ? 'yellow' : color[ 0 ]
                    }}
                />
            </View>
            {/* Header */}
            <View
                style={ style.headerContainer }
            >
                <TouchableOpacity
                    onPress={ () => navigation.goBack() }
                    style={ style.backBtn }
                >
                    <View>
                        <Text 
                            style={ style.row }
                        >
                            ←
                        </Text>
                        <Text
                            style={ style.swName }
                        >
                            { name } { `\n#${id}` }
                        </Text>
                    </View>
                </TouchableOpacity>
                <Image
                    style={ style.sw }
                    source={ require('./../../../assets/imagen starwars.jpg') }
                />
                <Image
                    style={ style.swImage }
                    source={{ uri: picture }}
                />
            </View>
        </View>
    );
}

const style = StyleSheet.create({
    leftContainer: {
        position: "absolute",
        left: 0,
        height: 370,
        width: "50%",
        backgroundColor: "gray",
        borderBottomLeftRadius: 1000,
        borderTopLeftRadius: 1000,
    },
    rightContainer: {
        position: "absolute",
        right: 0,
        height: 370,
        width: "50%",
        backgroundColor: "pink",
        borderBottomRightRadius: 1000,
        borderTopRightRadius: 1000,
    },
    headerContainer:{
        alignItems: "center",
        height: 370,
        zIndex: 999,
        borderBottomRightRadius: 1000,
        borderTopLeftRadius: 1000,
    },
    backBtn: {
        position: "absolute",
        left: -10,
        top: -30
    },
    row: {
        color: "black",
        fontSize: 80,
        top: 20
    },
    sw: {
        height: 300,
        opacity: 0.7,
        width: 300,
        position: "absolute",
        top: 30
    },
    swImage:{
        top: 65,
        height: 220,
        position: "absolute",
        width: 220
    },
    personName: {
        color: "black",
        fontSize: 40,
        fontWeight: "bold",
        alignSelf: "flex-start",
        top: 5,
        marginHorizontal: 12
    },
    swName: {
        color: "black",
        fontSize: 24,
        fontWeight: "bold",
        marginTop: 10,
        marginHorizontal: 12
    }
});