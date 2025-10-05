import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import { Dimensions, ScrollView, StyleSheet, View } from "react-native";

const { width: screenWidth } = Dimensions.get("window");

export default function StatsScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? "light"];

    // Datos de ejemplo para las gráficas
    const weeklyData = [
        { day: "Lun", distance: 5, time: 30 },
        { day: "Mar", distance: 7, time: 45 },
        { day: "Mié", distance: 0, time: 0 },
        { day: "Jue", distance: 6, time: 38 },
        { day: "Vie", distance: 8, time: 50 },
        { day: "Sáb", distance: 10, time: 60 },
        { day: "Dom", distance: 5, time: 30 },
    ];

    const maxDistance = Math.max(...weeklyData.map((item) => item.distance));

    const performanceMetrics = [
        { label: "Ritmo promedio", value: "5:30", change: "+2%", trend: "up" },
        {
            label: "Distancia semanal",
            value: "41km",
            change: "+15%",
            trend: "up",
        },
        {
            label: "Frecuencia cardíaca",
            value: "148 bpm",
            change: "-3%",
            trend: "down",
        },
        { label: "Recuperación", value: "Buena", change: "+5%", trend: "up" },
    ];

    return (
        <ScrollView style={styles.container}>
            <ThemedView style={styles.header}>
                <ThemedText type="title">Estadísticas</ThemedText>
                <ThemedText type="defaultSemiBold" style={styles.subtitle}>
                    Tu progreso semanal
                </ThemedText>
            </ThemedView>

            {/* Gráfica de distancia semanal */}
            <ThemedView style={styles.card}>
                <ThemedText type="subtitle">Distancia Semanal (km)</ThemedText>
                <View style={styles.chartContainer}>
                    {weeklyData.map((item, index) => (
                        <View key={index} style={styles.chartItem}>
                            <View style={styles.barContainer}>
                                <View
                                    style={[
                                        styles.bar,
                                        {
                                            height:
                                                item.distance > 0
                                                    ? (item.distance /
                                                          maxDistance) *
                                                      80
                                                    : 0,
                                            backgroundColor:
                                                item.distance > 0
                                                    ? colors.tint
                                                    : "#e0e0e0",
                                        },
                                    ]}
                                />
                            </View>
                            <ThemedText
                                type="default"
                                style={styles.chartLabel}
                            >
                                {item.day}
                            </ThemedText>
                            <ThemedText
                                type="default"
                                style={styles.chartValue}
                            >
                                {item.distance}km
                            </ThemedText>
                        </View>
                    ))}
                </View>
            </ThemedView>

            {/* Métricas de rendimiento */}
            <ThemedView style={styles.card}>
                <ThemedText type="subtitle">Métricas de Rendimiento</ThemedText>
                <View style={styles.metricsGrid}>
                    {performanceMetrics.map((metric, index) => (
                        <View key={index} style={styles.metricItem}>
                            <ThemedText
                                type="default"
                                style={styles.metricLabel}
                            >
                                {metric.label}
                            </ThemedText>
                            <View style={styles.metricValueContainer}>
                                <ThemedText
                                    type="defaultSemiBold"
                                    style={styles.metricValue}
                                >
                                    {metric.value}
                                </ThemedText>
                                <View
                                    style={[
                                        styles.changeIndicator,
                                        {
                                            backgroundColor:
                                                metric.trend === "up"
                                                    ? "#4CAF50"
                                                    : "#FF6B6B",
                                        },
                                    ]}
                                >
                                    <IconSymbol
                                        size={12}
                                        name={
                                            metric.trend === "up"
                                                ? "arrow.up"
                                                : "arrow.down"
                                        }
                                        color="#FFFFFF"
                                    />
                                    <ThemedText
                                        type="default"
                                        style={styles.changeText}
                                    >
                                        {metric.change}
                                    </ThemedText>
                                </View>
                            </View>
                        </View>
                    ))}
                </View>
            </ThemedView>

            {/* Tendencias */}
            <ThemedView style={styles.card}>
                <ThemedText type="subtitle">Tendencias</ThemedText>
                <View style={styles.trendsContainer}>
                    <View style={styles.trendItem}>
                        <IconSymbol
                            size={20}
                            name="arrow.forward"
                            color="#4CAF50"
                        />
                        <ThemedText type="default" style={styles.trendText}>
                            Mejor ritmo esta semana: 5:15 min/km
                        </ThemedText>
                    </View>
                    <View style={styles.trendItem}>
                        <IconSymbol
                            size={20}
                            name="flame.fill"
                            color="#FF9800"
                        />
                        <ThemedText type="default" style={styles.trendText}>
                            1,250 calorías quemadas
                        </ThemedText>
                    </View>
                    <View style={styles.trendItem}>
                        <IconSymbol
                            size={20}
                            name="calendar.badge.clock"
                            color="#2196F3"
                        />
                        <ThemedText type="default" style={styles.trendText}>
                            Consistencia: 5/7 días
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
    card: {
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        backgroundColor: "rgba(0, 200, 83, 0.1)",
    },
    chartContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end",
        height: 120,
        marginTop: 16,
    },
    chartItem: {
        alignItems: "center",
        flex: 1,
    },
    barContainer: {
        height: 80,
        justifyContent: "flex-end",
        marginBottom: 8,
    },
    bar: {
        width: 20,
        borderRadius: 5,
        marginHorizontal: 2,
    },
    chartLabel: {
        fontSize: 12,
        opacity: 0.7,
    },
    chartValue: {
        fontSize: 10,
        opacity: 0.5,
        marginTop: 2,
    },
    metricsGrid: {
        marginTop: 12,
    },
    metricItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(0,0,0,0.1)",
    },
    metricLabel: {
        fontSize: 14,
        opacity: 0.8,
    },
    metricValueContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    metricValue: {
        fontSize: 16,
    },
    changeIndicator: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
        gap: 2,
    },
    changeText: {
        fontSize: 10,
        color: "#FFFFFF",
    },
    trendsContainer: {
        marginTop: 12,
    },
    trendItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 8,
        gap: 12,
    },
    trendText: {
        fontSize: 14,
        flex: 1,
    },
});
