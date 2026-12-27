import { FontAwesome } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
type Props = {
    label: string;
    onPress?: () => void;
    theme?: "primary";
};

export default function Button({ label, theme, onPress }: Props) {
    if (theme === "primary") {
        return (
            <View style={styles.buttonContainer}>
                <Pressable
                    style={[styles.button, styles.primaryButton]}
                    onPress={onPress}
                >
                    <FontAwesome
                        name="picture-o"
                        size={18}
                        color={"#25292e"}
                        style={styles.buttonIcon}
                    />
                    <Text style={[styles.buttonLabel, { color: "#25292e" }]}>
                        {label}
                    </Text>
                </Pressable>
            </View>
        );
    }
    return (
        <View style={styles.buttonContainer}>
            <Pressable style={styles.button} onPress={onPress}>
                <Text style={styles.buttonLabel}>{label}</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    buttonContainer: {
        width: 320,
        height: 68,
        alignItems: "center",
        justifyContent: "center",
    },
    button: {
        height: 48,
        paddingHorizontal: 20,
        borderRadius: 18,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 8,
    },
    primaryButton: {
        backgroundColor: "#ffd33d",
    },
    buttonLabel: {
        color: "#fff",
        fontSize: 16,
    },
    buttonIcon: {
        paddingRight: 8,
    },
});
