import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? "light"];

    const quickStats = [
        {
            label: "Carreras esta semana",
            value: "3",
            icon: "figure.run" as const,
        },
        { label: "Km totales", value: "15.2", icon: "location.fill" as const },
        {
            label: "Tiempo total",
            value: "1h 25m",
            icon: "stopwatch.fill" as const,
        },
        { label: "Calorías", value: "1,250", icon: "flame.fill" as const },
    ];

    return (
        <ScrollView style={styles.container}>
            <ThemedView style={styles.header}>
                <ThemedText type="title">¡Bienvenido!</ThemedText>
                <ThemedText type="defaultSemiBold" style={styles.subtitle}>
                    Tu progreso de hoy
                </ThemedText>
            </ThemedView>

            {/* Estadísticas rápidas */}
            <ThemedView style={styles.statsGrid}>
                {quickStats.map((stat, index) => (
                    <View key={index} style={styles.statCard}>
                        <IconSymbol
                            size={24}
                            name={stat.icon}
                            color={colors.tint}
                        />
                        <ThemedText
                            type="defaultSemiBold"
                            style={styles.statValue}
                        >
                            {stat.value}
                        </ThemedText>
                        <ThemedText type="default" style={styles.statLabel}>
                            {stat.label}
                        </ThemedText>
                    </View>
                ))}
            </ThemedView>

            {/* Acciones rápidas */}
            <ThemedView style={styles.section}>
                <ThemedText type="subtitle">Acciones rápidas</ThemedText>
                <View style={styles.actionsContainer}>
                    <TouchableOpacity
                        style={[
                            styles.actionButton,
                            { backgroundColor: colors.tint },
                        ]}
                    >
                        <IconSymbol
                            size={24}
                            name="plus.circle.fill"
                            color="#FFFFFF"
                        />
                        <ThemedText
                            type="defaultSemiBold"
                            style={styles.actionText}
                        >
                            Nueva Carrera
                        </ThemedText>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButtonOutline}>
                        <IconSymbol
                            size={24}
                            name="chart.line.uptrend.xyaxis"
                            color={colors.tint}
                        />
                        <ThemedText
                            type="defaultSemiBold"
                            style={[styles.actionText, { color: colors.tint }]}
                        >
                            Ver Progreso
                        </ThemedText>
                    </TouchableOpacity>
                </View>
            </ThemedView>

            {/* Próximo entrenamiento */}
            <ThemedView style={styles.section}>
                <ThemedText type="subtitle">Próximo entrenamiento</ThemedText>
                <View style={styles.trainingCard}>
                    <IconSymbol
                        size={32}
                        name="dumbbell.fill"
                        color={colors.tint}
                    />
                    <View style={styles.trainingInfo}>
                        <ThemedText type="defaultSemiBold">
                            Carrera suave
                        </ThemedText>
                        <ThemedText type="default">30 minutos • 5km</ThemedText>
                        <ThemedText type="default" style={styles.trainingTime}>
                            Mañana 7:00 AM
                        </ThemedText>
                    </View>
                </View>
            </ThemedView>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    header: {
        marginBottom: 24,
    },
    subtitle: {
        marginTop: 8,
        opacity: 0.7,
    },
    statsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginBottom: 24,
    },
    statCard: {
        width: "48%",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 12,
        backgroundColor: "rgba(0, 200, 83, 0.1)",
    },
    statValue: {
        fontSize: 20,
        marginTop: 8,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        textAlign: "center",
        opacity: 0.7,
    },
    section: {
        marginBottom: 24,
    },
    actionsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 12,
    },
    actionButton: {
        flex: 0.48,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        borderRadius: 12,
        gap: 8,
    },
    actionButtonOutline: {
        flex: 0.48,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        borderRadius: 12,
        borderWidth: 2,
        gap: 8,
    },
    actionText: {
        color: "#FFFFFF",
        fontSize: 14,
    },
    trainingCard: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        borderRadius: 12,
        marginTop: 12,
        backgroundColor: "rgba(0, 200, 83, 0.1)",
        gap: 16,
    },
    trainingInfo: {
        flex: 1,
    },
    trainingTime: {
        fontSize: 12,
        opacity: 0.7,
        marginTop: 4,
    },
});
