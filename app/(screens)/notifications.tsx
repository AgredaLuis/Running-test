import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Switch, View } from "react-native";

type NotificationKeys =
    | "trainingReminders"
    | "progressUpdates"
    | "weeklyReports"
    | "soundEnabled"
    | "achievementAlerts"
    | "socialNotifications";

interface NotificationsState {
    trainingReminders: boolean;
    progressUpdates: boolean;
    weeklyReports: boolean;
    soundEnabled: boolean;
    achievementAlerts: boolean;
    socialNotifications: boolean;
}

export default function NotificationsScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? "light"];

    const [notifications, setNotifications] = useState<NotificationsState>({
        trainingReminders: true,
        progressUpdates: true,
        weeklyReports: false,
        soundEnabled: true,
        achievementAlerts: true,
        socialNotifications: false,
    });

    const toggleNotification = (key: NotificationKeys) => {
        setNotifications((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const notificationSettings = [
        {
            key: "trainingReminders" as NotificationKeys,
            title: "Recordatorios de entrenamiento",
            description: "Notificaciones para tus sesiones programadas",
            icon: "bell.fill" as const,
        },
        {
            key: "progressUpdates" as NotificationKeys,
            title: "Actualizaciones de progreso",
            description: "Alertas cuando alcanzas nuevos récords",
            icon: "chart.line.uptrend.xyaxis" as const,
        },
        {
            key: "weeklyReports" as NotificationKeys,
            title: "Reportes semanales",
            description: "Resumen de tu actividad semanal",
            icon: "doc.text.fill" as const,
        },
        {
            key: "achievementAlerts" as NotificationKeys,
            title: "Logros desbloqueados",
            description: "Cuando completes nuevos objetivos",
            icon: "trophy.fill" as const,
        },
        {
            key: "socialNotifications" as NotificationKeys,
            title: "Notificaciones sociales",
            description: "Actividad de tus amigos y comunidad",
            icon: "person.2.fill" as const,
        },
        {
            key: "soundEnabled" as NotificationKeys,
            title: "Sonidos de la app",
            description: "Efectos de sonido y feedback auditivo",
            icon: "speaker.wave.2.fill" as const,
        },
    ];

    return (
        <ScrollView style={styles.container}>
            {/* Header */}
            <ThemedView style={styles.header}>
                <IconSymbol size={48} name="bell.badge.fill" color="#FFFFFF" />
                <ThemedText type="title" style={styles.headerTitle}>
                    Notificaciones
                </ThemedText>
                <ThemedText type="default" style={styles.headerSubtitle}>
                    Personaliza cómo quieres recibir las notificaciones
                </ThemedText>
            </ThemedView>

            {/* Configuración de notificaciones */}
            <ThemedView style={styles.card}>
                <ThemedText type="subtitle" style={styles.sectionTitle}>
                    Preferencias de Notificación
                </ThemedText>

                {notificationSettings.map((setting, index) => (
                    <View key={setting.key} style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <View style={styles.settingIcon}>
                                <IconSymbol
                                    size={20}
                                    name={setting.icon}
                                    color={colors.tint}
                                />
                            </View>
                            <View style={styles.settingText}>
                                <ThemedText type="defaultSemiBold">
                                    {setting.title}
                                </ThemedText>
                                <ThemedText
                                    type="default"
                                    style={styles.settingDescription}
                                >
                                    {setting.description}
                                </ThemedText>
                            </View>
                        </View>
                        <Switch
                            value={notifications[setting.key]}
                            onValueChange={() =>
                                toggleNotification(setting.key)
                            }
                            trackColor={{ false: "#767577", true: colors.tint }}
                            thumbColor={
                                notifications[setting.key]
                                    ? "#FFFFFF"
                                    : "#f4f3f4"
                            }
                        />
                    </View>
                ))}
            </ThemedView>

            {/* Información adicional */}
            <ThemedView style={styles.infoCard}>
                <IconSymbol
                    size={24}
                    name="info.circle.fill"
                    color={colors.tint}
                />
                <View style={styles.infoText}>
                    <ThemedText type="defaultSemiBold">
                        Configuración del sistema
                    </ThemedText>
                    <ThemedText type="default" style={styles.infoDescription}>
                        Algunas configuraciones pueden requerir ajustes
                        adicionales en la configuración de tu dispositivo.
                    </ThemedText>
                </View>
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
    headerTitle: {
        color: "#FFFFFF",
        fontSize: 28,
        marginTop: 16,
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
        marginTop: -20,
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
    sectionTitle: {
        marginBottom: 20,
        color: "#333",
        fontSize: 18,
    },
    settingItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#f0f0f0",
    },
    settingInfo: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    settingIcon: {
        width: 40,
        alignItems: "center",
    },
    settingText: {
        flex: 1,
        marginLeft: 12,
    },
    settingDescription: {
        fontSize: 12,
        color: "#666",
        marginTop: 2,
    },
    infoCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(0, 200, 83, 0.1)",
        margin: 16,
        padding: 16,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: "#00C853",
    },
    infoText: {
        flex: 1,
        marginLeft: 12,
    },
    infoDescription: {
        fontSize: 12,
        color: "#666",
        marginTop: 4,
    },
});
