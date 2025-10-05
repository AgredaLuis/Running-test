import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function TrainingScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? "light"];

    const [runData, setRunData] = useState({
        distance: "",
        time: "",
        fatigue: 3,
        notes: "",
    });

    const recentRuns = [
        {
            id: 1,
            date: "Hoy",
            distance: "5km",
            time: "30min",
            fatigue: 3,
            pace: "6:00",
        },
        {
            id: 2,
            date: "Ayer",
            distance: "7km",
            time: "45min",
            fatigue: 4,
            pace: "6:25",
        },
        {
            id: 3,
            date: "15 Oct",
            distance: "10km",
            time: "55min",
            fatigue: 5,
            pace: "5:30",
        },
    ];

    const fatigueLevels = [
        { level: 1, emoji: "😊", label: "Muy fácil" },
        { level: 2, emoji: "🙂", label: "Fácil" },
        { level: 3, emoji: "😐", label: "Normal" },
        { level: 4, emoji: "😓", label: "Difícil" },
        { level: 5, emoji: "😫", label: "Muy difícil" },
    ];

    const handleSaveRun = () => {
        // Aquí iría la lógica para guardar la carrera
        alert("Carrera guardada exitosamente!");
        setRunData({ distance: "", time: "", fatigue: 3, notes: "" });
    };

    return (
        <ScrollView style={styles.container}>
            <ThemedView style={styles.header}>
                <ThemedText type="title">Registrar Carrera</ThemedText>
                <ThemedText type="defaultSemiBold" style={styles.subtitle}>
                    Registra tu entrenamiento de hoy
                </ThemedText>
            </ThemedView>

            {/* Formulario de registro */}
            <ThemedView style={styles.card}>
                <ThemedText type="subtitle">Nueva Carrera</ThemedText>

                <View style={styles.inputRow}>
                    <View style={styles.inputContainer}>
                        <ThemedText type="defaultSemiBold" style={styles.label}>
                            Distancia (km)
                        </ThemedText>
                        <TextInput
                            style={styles.input}
                            placeholder="5.0"
                            value={runData.distance}
                            onChangeText={(text) =>
                                setRunData((prev) => ({
                                    ...prev,
                                    distance: text,
                                }))
                            }
                            keyboardType="numeric"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <ThemedText type="defaultSemiBold" style={styles.label}>
                            Tiempo (min)
                        </ThemedText>
                        <TextInput
                            style={styles.input}
                            placeholder="30"
                            value={runData.time}
                            onChangeText={(text) =>
                                setRunData((prev) => ({ ...prev, time: text }))
                            }
                            keyboardType="numeric"
                        />
                    </View>
                </View>

                {/* Nivel de fatiga */}
                <View style={styles.fatigueSection}>
                    <ThemedText type="defaultSemiBold" style={styles.label}>
                        Nivel de fatiga
                    </ThemedText>
                    <View style={styles.fatigueButtons}>
                        {fatigueLevels.map((level) => (
                            <TouchableOpacity
                                key={level.level}
                                style={[
                                    styles.fatigueButton,
                                    runData.fatigue === level.level &&
                                        styles.fatigueButtonSelected,
                                ]}
                                onPress={() =>
                                    setRunData((prev) => ({
                                        ...prev,
                                        fatigue: level.level,
                                    }))
                                }
                            >
                                <ThemedText
                                    type="default"
                                    style={styles.fatigueEmoji}
                                >
                                    {level.emoji}
                                </ThemedText>
                                <ThemedText
                                    type="default"
                                    style={styles.fatigueLabel}
                                >
                                    {level.label}
                                </ThemedText>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Notas adicionales */}
                <View style={styles.notesContainer}>
                    <ThemedText type="defaultSemiBold" style={styles.label}>
                        Notas adicionales
                    </ThemedText>
                    <TextInput
                        style={styles.notesInput}
                        placeholder="¿Cómo te sentiste? Condiciones del clima, etc..."
                        value={runData.notes}
                        onChangeText={(text) =>
                            setRunData((prev) => ({ ...prev, notes: text }))
                        }
                        multiline
                        numberOfLines={3}
                    />
                </View>

                <TouchableOpacity
                    style={[
                        styles.saveButton,
                        { backgroundColor: colors.tint },
                    ]}
                    onPress={handleSaveRun}
                >
                    <IconSymbol
                        size={20}
                        name="checkmark.circle.fill"
                        color="#FFFFFF"
                    />
                    <ThemedText
                        type="defaultSemiBold"
                        style={styles.saveButtonText}
                    >
                        Guardar Carrera
                    </ThemedText>
                </TouchableOpacity>
            </ThemedView>

            {/* Carreras recientes */}
            <ThemedView style={styles.card}>
                <ThemedText type="subtitle">Carreras Recientes</ThemedText>
                {recentRuns.map((run) => (
                    <View key={run.id} style={styles.runItem}>
                        <View style={styles.runHeader}>
                            <ThemedText type="defaultSemiBold">
                                {run.date}
                            </ThemedText>
                            <ThemedText
                                type="default"
                                style={styles.runDistance}
                            >
                                {run.distance}
                            </ThemedText>
                        </View>
                        <View style={styles.runDetails}>
                            <ThemedText type="default" style={styles.runDetail}>
                                ⏱️ {run.time}
                            </ThemedText>
                            <ThemedText type="default" style={styles.runDetail}>
                                🎯 {run.pace}/km
                            </ThemedText>
                            <ThemedText type="default" style={styles.runDetail}>
                                {
                                    fatigueLevels.find(
                                        (f) => f.level === run.fatigue
                                    )?.emoji
                                }{" "}
                                Fatiga
                            </ThemedText>
                        </View>
                    </View>
                ))}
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
    inputRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 16,
    },
    inputContainer: {
        flex: 0.48,
    },
    label: {
        marginBottom: 8,
        fontSize: 14,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: "#FFFFFF",
    },
    fatigueSection: {
        marginBottom: 16,
    },
    fatigueButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 8,
    },
    fatigueButton: {
        alignItems: "center",
        padding: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#ddd",
        flex: 1,
        marginHorizontal: 2,
    },
    fatigueButtonSelected: {
        borderColor: "#00C853",
        backgroundColor: "rgba(0, 200, 83, 0.2)",
    },
    fatigueEmoji: {
        fontSize: 20,
    },
    fatigueLabel: {
        fontSize: 10,
        marginTop: 4,
        textAlign: "center",
    },
    notesContainer: {
        marginBottom: 16,
    },
    notesInput: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 12,
        fontSize: 14,
        backgroundColor: "#FFFFFF",
        textAlignVertical: "top",
        minHeight: 80,
    },
    saveButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        borderRadius: 8,
        gap: 8,
    },
    saveButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
    },
    runItem: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(0,0,0,0.1)",
    },
    runHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 4,
    },
    runDistance: {
        fontSize: 16,
        fontWeight: "600",
    },
    runDetails: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    runDetail: {
        fontSize: 12,
        opacity: 0.7,
    },
});
