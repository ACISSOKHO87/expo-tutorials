import Button from "@/components/Button";
import ImageViewer from "@/components/ImageViewer";
import { Platform, StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const PlaceholderImage = require("@/assets/images/background-image.png");

export default function HomeScreen() {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <View style={styles.imageContainer}>
                    <ImageViewer imgSource={PlaceholderImage} />
                </View>
                <View style={styles.footerContainer}>
                    <Button
                        label="Choose a photo"
                        onPress={() => alert("You pressed a button.")}
                        theme="primary"
                    />
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#25292e",
        alignItems: "center",
    },
    imageContainer: {
        flex: 1,
        paddingTop: Platform.select({ web: 96, default: 20 }),
    },

    footerContainer: {
        flex: 1 / 3,
        alignItems: "center",
    },
});
