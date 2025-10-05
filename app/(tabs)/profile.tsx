import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Link } from "expo-router";
import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function ProfileScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? "light"];

    const [userData, setUserData] = useState({
        name: "Juan Pérez",
        email: "juan@ejemplo.com",
        age: "28",
        weight: "75",
        height: "175",
        goal: "Mejorar ritmo 5k",
        level: "Intermedio",
    });

    const handleUpdateProfile = () => {
        alert("Perfil actualizado exitosamente!");
    };

    const menuItems = [
        {
            title: "Notificaciones",
            description: "Configura tus preferencias de notificaciones",
            icon: "bell.fill" as const,
            route: "/notifications",
        },
        {
            title: "Plan Premium",
            description: "Obtén tu plan personalizado con IA",
            icon: "sparkles" as const,
            route: "/premium",
        },
        {
            title: "Acerca de",
            description: "Información sobre la aplicación",
            icon: "info.circle.fill" as const,
            route: "/about",
        },
        {
            title: "Cerrar Sesión",
            description: "Salir de tu cuenta",
            icon: "rectangle.portrait.and.arrow.right" as const,
            route: "/",
        },
    ];

    return (
        <ScrollView style={styles.container}>
            {/* Header característico */}
            <ThemedView style={styles.header}>
                <View style={styles.headerContent}>
                    <View style={styles.avatar}>
                        <IconSymbol
                            size={40}
                            name="person.fill"
                            color="#FFFFFF"
                        />
                    </View>
                    <View style={styles.headerText}>
                        <ThemedText type="title" style={styles.headerTitle}>
                            {userData.name}
                        </ThemedText>
                        <ThemedText
                            type="default"
                            style={styles.headerSubtitle}
                        >
                            {userData.level} • {userData.goal}
                        </ThemedText>
                    </View>
                </View>
            </ThemedView>

            {/* Información personal */}
            <ThemedView style={styles.card}>
                <ThemedText type="subtitle" style={styles.cardTitle}>
                    Información Personal
                </ThemedText>

                <View style={styles.inputGroup}>
                    <ThemedText type="defaultSemiBold" style={styles.label}>
                        Nombre completo
                    </ThemedText>
                    <TextInput
                        style={styles.input}
                        value={userData.name}
                        onChangeText={(text) =>
                            setUserData((prev) => ({ ...prev, name: text }))
                        }
                    />
                </View>

                <View style={styles.inputGroup}>
                    <ThemedText type="defaultSemiBold" style={styles.label}>
                        Correo electrónico
                    </ThemedText>
                    <TextInput
                        style={styles.input}
                        value={userData.email}
                        onChangeText={(text) =>
                            setUserData((prev) => ({ ...prev, email: text }))
                        }
                        keyboardType="email-address"
                    />
                </View>

                <View style={styles.row}>
                    <View style={[styles.inputGroup, styles.halfInput]}>
                        <ThemedText type="defaultSemiBold" style={styles.label}>
                            Edad
                        </ThemedText>
                        <TextInput
                            style={styles.input}
                            value={userData.age}
                            onChangeText={(text) =>
                                setUserData((prev) => ({ ...prev, age: text }))
                            }
                            keyboardType="numeric"
                        />
                    </View>

                    <View style={[styles.inputGroup, styles.halfInput]}>
                        <ThemedText type="defaultSemiBold" style={styles.label}>
                            Peso (kg)
                        </ThemedText>
                        <TextInput
                            style={styles.input}
                            value={userData.weight}
                            onChangeText={(text) =>
                                setUserData((prev) => ({
                                    ...prev,
                                    weight: text,
                                }))
                            }
                            keyboardType="numeric"
                        />
                    </View>
                </View>

                <View style={styles.inputGroup}>
                    <ThemedText type="defaultSemiBold" style={styles.label}>
                        Altura (cm)
                    </ThemedText>
                    <TextInput
                        style={styles.input}
                        value={userData.height}
                        onChangeText={(text) =>
                            setUserData((prev) => ({ ...prev, height: text }))
                        }
                        keyboardType="numeric"
                    />
                </View>

                <View style={styles.inputGroup}>
                    <ThemedText type="defaultSemiBold" style={styles.label}>
                        Meta principal
                    </ThemedText>
                    <TextInput
                        style={styles.input}
                        value={userData.goal}
                        onChangeText={(text) =>
                            setUserData((prev) => ({ ...prev, goal: text }))
                        }
                        placeholder="Ej: Completar un maratón"
                    />
                </View>

                <TouchableOpacity
                    style={[
                        styles.updateButton,
                        { backgroundColor: colors.tint },
                    ]}
                    onPress={handleUpdateProfile}
                >
                    <ThemedText
                        type="defaultSemiBold"
                        style={styles.updateButtonText}
                    >
                        Actualizar Perfil
                    </ThemedText>
                </TouchableOpacity>
            </ThemedView>

            {/* Menú de opciones */}
            <ThemedView style={styles.card}>
                <ThemedText type="subtitle" style={styles.cardTitle}>
                    Configuración
                </ThemedText>

                {menuItems.map((item, index) => (
                    <Link key={index} href={item.route as any} asChild>
                        <TouchableOpacity style={styles.menuItem}>
                            <View style={styles.menuIcon}>
                                <IconSymbol
                                    size={24}
                                    name={item.icon}
                                    color={colors.tint}
                                />
                            </View>
                            <View style={styles.menuText}>
                                <ThemedText type="defaultSemiBold">
                                    {item.title}
                                </ThemedText>
                                <ThemedText
                                    type="default"
                                    style={styles.menuDescription}
                                >
                                    {item.description}
                                </ThemedText>
                            </View>
                            <IconSymbol
                                size={20}
                                name="chevron.right"
                                color="#666"
                            />
                        </TouchableOpacity>
                    </Link>
                ))}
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
        paddingBottom: 30,
        paddingHorizontal: 20,
    },
    headerContent: {
        flexDirection: "row",
        alignItems: "center",
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "rgba(255,255,255,0.3)",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 16,
        borderWidth: 3,
        borderColor: "rgba(255,255,255,0.5)",
    },
    headerText: {
        flex: 1,
    },
    headerTitle: {
        color: "#FFFFFF",
        fontSize: 24,
        marginBottom: 4,
    },
    headerSubtitle: {
        color: "rgba(255,255,255,0.8)",
        fontSize: 16,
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
        marginBottom: 20,
        color: "#333",
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        marginBottom: 8,
        fontSize: 14,
        color: "#333",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        backgroundColor: "#f8f9fa",
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    halfInput: {
        flex: 0.48,
    },
    updateButton: {
        padding: 16,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 8,
    },
    updateButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#f0f0f0",
    },
    menuIcon: {
        width: 40,
        alignItems: "center",
        marginRight: 12,
    },
    menuText: {
        flex: 1,
    },
    menuDescription: {
        fontSize: 12,
        color: "#666",
        marginTop: 2,
    },
});
