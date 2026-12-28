import Button from "@/components/Button";
import ImageViewer from "@/components/ImageViewer";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const PlaceholderImage = require("@/assets/images/background-image.png");

export default function HomeScreen() {
    const [selectedImage, setSelectedImage] = useState<string | undefined>();
    // expo-image-picker provides the launchImageLibraryAsync() method, which opens the system UI to select an image or a video from the device's media library.
    const pickerImageAsync = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setSelectedImage(result.assets[0].uri);
            console.log(result);
        } else {
            alert("You dit not select any image");
        }
    };

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <View style={styles.imageContainer}>
                    <ImageViewer
                        imgSource={PlaceholderImage}
                        selectedImage={selectedImage}
                    />
                </View>
                <View style={styles.footerContainer}>
                    <Button
                        label="Choose a photo"
                        onPress={pickerImageAsync}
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
