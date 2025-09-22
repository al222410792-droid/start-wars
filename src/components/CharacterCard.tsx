import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SwPaginateResponse } from "../interfaces/SwInterfaces";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../navigator/types";

interface Props {
    character: SwPaginateResponse;
}

export const CharacterCard = ({ character }: Props) => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

    const getCharacterId = (url: string) => {
        const urlParts = url.split('/');
        return urlParts[urlParts.length - 2];
    };

    const id = getCharacterId(character.url);
    const picture = `https://starwars-visualguide.com/assets/img/characters/${id}.jpg`;

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('SwScreen', { id, name: character.name, picture })}
        >
            <View style={styles.card}>
                <Text style={styles.name}>{character.name}</Text>
                <Text>Altura: {character.heigth}</Text>
                <Text>Peso: {character.mass}</Text>
                <Text>Genero: {character.gender}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        padding: 12,
        marginVertical: 6,
        backgroundColor: "#222",
        borderRadius: 8,
    },
    name: {
        fontWeight: "bold",
        fontSize: 16,
        color: "yellow",
        marginBottom: 4,
    },
});