import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}> About screen.</Text>
            <Link href={"/"} style={styles.button}>
                Go to Home Screen
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#25292E",
    },
    text: {
        fontSize: 14,
        color: "#fff",
        fontWeight: 900,
    },
    button: {
        fontSize: 20,
        textDecorationLine: "underline",
        color: "#FFF",
    },
});
