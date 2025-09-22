import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SwPaginateResponse } from "../interfaces/SwInterfaces";

interface Props {
    character: SwPaginateResponse;
}

export const CharacterCard = ({ character}: Props) => {

    return (
        <View style={styles.card}>
            <Text style={styles.name}>{character.name}</Text>
            <Text>Altura: {character.heigth}</Text>
            <Text>Peso: {character.mass}</Text>
            <Text>Genero: {character.gender}</Text>
        </View>
    );
};
const styles = StyleSheet.create({
    card: {
        padding: 12,
        marginVertical: 6,
        backgroundColor: "#222",
        borderRadius: 8,
    },
    name:{
        fontWeight: "bold",
        fontSize: 16,
        color: "yellow",
        marginBottom: 4,
    },
});