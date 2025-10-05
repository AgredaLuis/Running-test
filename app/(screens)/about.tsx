import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import {
    Linking,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";

export default function AboutScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? "light"];

    const appInfo = {
        version: "1.0.0",
        build: "2024.1",
        developer: "RunTracker Team",
    };

    const links = [
        {
            title: "Términos de Servicio",
            icon: "doc.text.fill" as const,
            url: "https://example.com/terms",
        },
        {
            title: "Política de Privacidad",
            icon: "lock.shield.fill" as const,
            url: "https://example.com/privacy",
        },
        {
            title: "Soporte Técnico",
            icon: "questionmark.circle.fill" as const,
            url: "mailto:support@runtracker.com",
        },
        {
            title: "Sitio Web",
            icon: "globe" as const,
            url: "https://runtracker.com",
        },
    ];

    const handleLinkPress = (url: string) => {
        Linking.openURL(url);
    };

    return (
        <ScrollView style={styles.container}>
            {/* Header */}
            <ThemedView style={styles.header}>
                <View style={styles.appIcon}>
                    <IconSymbol size={60} name="figure.run" color="#FFFFFF" />
                </View>
                <ThemedText type="title" style={styles.headerTitle}>
                    RunTracker
                </ThemedText>
                <ThemedText type="default" style={styles.headerSubtitle}>
                    Tu compañero inteligente de running
                </ThemedText>
            </ThemedView>

            {/* Información de la app */}
            <ThemedView style={styles.card}>
                <ThemedText type="subtitle" style={styles.cardTitle}>
                    Acerca de la Aplicación
                </ThemedText>

                <ThemedText type="default" style={styles.description}>
                    RunTracker es una aplicación diseñada para corredores de
                    todos los niveles. Utilizamos inteligencia artificial para
                    crear planes personalizados y ayudarte a alcanzar tus metas
                    de running.
                </ThemedText>

                <View style={styles.infoGrid}>
                    <View style={styles.infoItem}>
                        <ThemedText
                            type="defaultSemiBold"
                            style={styles.infoLabel}
                        >
                            Versión
                        </ThemedText>
                        <ThemedText type="default" style={styles.infoValue}>
                            {appInfo.version}
                        </ThemedText>
                    </View>
                    <View style={styles.infoItem}>
                        <ThemedText
                            type="defaultSemiBold"
                            style={styles.infoLabel}
                        >
                            Build
                        </ThemedText>
                        <ThemedText type="default" style={styles.infoValue}>
                            {appInfo.build}
                        </ThemedText>
                    </View>
                    <View style={styles.infoItem}>
                        <ThemedText
                            type="defaultSemiBold"
                            style={styles.infoLabel}
                        >
                            Desarrollador
                        </ThemedText>
                        <ThemedText type="default" style={styles.infoValue}>
                            {appInfo.developer}
                        </ThemedText>
                    </View>
                </View>
            </ThemedView>

            {/* Enlaces importantes */}
            <ThemedView style={styles.card}>
                <ThemedText type="subtitle" style={styles.cardTitle}>
                    Enlaces Importantes
                </ThemedText>

                {links.map((link, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.linkItem}
                        onPress={() => handleLinkPress(link.url)}
                    >
                        <View style={styles.linkInfo}>
                            <IconSymbol
                                size={20}
                                name={link.icon}
                                color={colors.tint}
                            />
                            <ThemedText
                                type="defaultSemiBold"
                                style={styles.linkText}
                            >
                                {link.title}
                            </ThemedText>
                        </View>
                        <IconSymbol
                            size={16}
                            name="arrow.up.forward"
                            color="#666"
                        />
                    </TouchableOpacity>
                ))}
            </ThemedView>

            {/* Créditos */}
            <ThemedView style={styles.creditsCard}>
                <IconSymbol size={24} name="heart.fill" color="#FF6B6B" />
                <ThemedText type="default" style={styles.creditsText}>
                    Hecho con ❤️ para la comunidad running
                </ThemedText>
            </ThemedView>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8f9fa",
    },
    header: {
        backgroundColor: "#00C853",
        paddingTop: 60,
        paddingBottom: 40,
        paddingHorizontal: 20,
        alignItems: "center",
    },
    appIcon: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "rgba(255,255,255,0.2)",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },
    headerTitle: {
        color: "#FFFFFF",
        fontSize: 32,
        marginBottom: 8,
        textAlign: "center",
    },
    headerSubtitle: {
        color: "rgba(255,255,255,0.8)",
        fontSize: 16,
        textAlign: "center",
    },
    card: {
        backgroundColor: "#FFFFFF",
        margin: 16,
        padding: 20,
        borderRadius: 16,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    cardTitle: {
        marginBottom: 16,
        color: "#333",
    },
    description: {
        lineHeight: 20,
        color: "#666",
        marginBottom: 20,
    },
    infoGrid: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    infoItem: {
        alignItems: "center",
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        color: "#999",
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 14,
        color: "#333",
    },
    linkItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#f0f0f0",
    },
    linkInfo: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    linkText: {
        marginLeft: 12,
        color: "#333",
    },
    creditsCard: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0, 200, 83, 0.1)",
        margin: 16,
        padding: 20,
        borderRadius: 12,
    },
    creditsText: {
        marginLeft: 8,
        color: "#666",
        fontStyle: "italic",
    },
});
