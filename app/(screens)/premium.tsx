import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

export default function PremiumScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? "light"];

    const plans = [
        {
            name: "Gratuito",
            price: "$0",
            period: "siempre",
            features: [
                "Registro de carreras básico",
                "Estadísticas semanales",
                "Plan de entrenamiento estándar",
                "Comunidad básica",
            ],
            limitations: ["Sin análisis avanzado", "Plan genérico", "Sin IA"],
            buttonText: "Plan Actual",
            buttonVariant: "outline" as const,
        },
        {
            name: "Premium",
            price: "$9.99",
            period: "por mes",
            features: [
                "Plan personalizado con IA",
                "Análisis avanzado de rendimiento",
                "Recomendaciones inteligentes",
                "Soporte prioritario 24/7",
                "Entrenamientos adaptativos",
                "Nutrición personalizada",
                "Sin anuncios",
            ],
            popular: true,
            buttonText: "Obtener Premium",
            buttonVariant: "primary" as const,
        },
    ];

    const features = [
        {
            icon: "brain.head.profile" as const,
            title: "IA Personalizada",
            description: "Plan único basado en tu progreso y metas",
        },
        {
            icon: "chart.line.uptrend.xyaxis" as const,
            title: "Análisis Avanzado",
            description: "Métricas detalladas y predicciones",
        },
        {
            icon: "bolt.heart.fill" as const,
            title: "Adaptación en Tiempo Real",
            description: "Ajusta tu plan según tu rendimiento",
        },
        {
            icon: "crown.fill" as const,
            title: "Experiencia Premium",
            description: "Sin anuncios y soporte prioritario",
        },
    ];

    return (
        <ScrollView style={styles.container}>
            {/* Header */}
            <ThemedView style={styles.header}>
                <IconSymbol size={48} name="sparkles" color="#FFD700" />
                <ThemedText type="title" style={styles.headerTitle}>
                    Plan Premium
                </ThemedText>
                <ThemedText type="default" style={styles.headerSubtitle}>
                    Lleva tu entrenamiento al siguiente nivel con IA
                </ThemedText>
            </ThemedView>

            {/* Planes */}
            <View style={styles.plansContainer}>
                {plans.map((plan, index) => (
                    <ThemedView
                        key={plan.name}
                        style={[
                            styles.planCard,
                            plan.popular && styles.popularPlan,
                        ]}
                    >
                        {plan.popular && (
                            <View style={styles.popularBadge}>
                                <ThemedText
                                    type="defaultSemiBold"
                                    style={styles.popularText}
                                >
                                    MÁS POPULAR
                                </ThemedText>
                            </View>
                        )}

                        <ThemedText type="subtitle" style={styles.planName}>
                            {plan.name}
                        </ThemedText>

                        <View style={styles.priceContainer}>
                            <ThemedText type="title" style={styles.price}>
                                {plan.price}
                            </ThemedText>
                            <ThemedText type="default" style={styles.period}>
                                /{plan.period}
                            </ThemedText>
                        </View>

                        <View style={styles.featuresList}>
                            {plan.features.map((feature, featureIndex) => (
                                <View
                                    key={featureIndex}
                                    style={styles.featureItem}
                                >
                                    <IconSymbol
                                        size={16}
                                        name="checkmark.circle.fill"
                                        color={
                                            plan.popular ? "#00C853" : "#666"
                                        }
                                    />
                                    <ThemedText
                                        type="default"
                                        style={[
                                            styles.featureText,
                                            plan.popular &&
                                                styles.premiumFeatureText,
                                        ]}
                                    >
                                        {feature}
                                    </ThemedText>
                                </View>
                            ))}
                        </View>

                        {plan.limitations && (
                            <View style={styles.limitationsList}>
                                {plan.limitations.map(
                                    (limitation, limitationIndex) => (
                                        <View
                                            key={limitationIndex}
                                            style={styles.limitationItem}
                                        >
                                            <IconSymbol
                                                size={16}
                                                name="xmark.circle.fill"
                                                color="#FF6B6B"
                                            />
                                            <ThemedText
                                                type="default"
                                                style={styles.limitationText}
                                            >
                                                {limitation}
                                            </ThemedText>
                                        </View>
                                    )
                                )}
                            </View>
                        )}

                        <TouchableOpacity
                            style={[
                                styles.planButton,
                                plan.buttonVariant === "primary"
                                    ? styles.primaryButton
                                    : styles.outlineButton,
                            ]}
                        >
                            <ThemedText
                                type="defaultSemiBold"
                                style={[
                                    styles.planButtonText,
                                    plan.buttonVariant === "primary"
                                        ? styles.primaryButtonText
                                        : styles.outlineButtonText,
                                ]}
                            >
                                {plan.buttonText}
                            </ThemedText>
                        </TouchableOpacity>
                    </ThemedView>
                ))}
            </View>

            {/* Características Premium */}
            <ThemedView style={styles.featuresCard}>
                <ThemedText type="subtitle" style={styles.featuresTitle}>
                    ¿Qué incluye Premium?
                </ThemedText>

                <View style={styles.featuresGrid}>
                    {features.map((feature, index) => (
                        <View key={index} style={styles.featureCard}>
                            <View style={styles.featureIcon}>
                                <IconSymbol
                                    size={24}
                                    name={feature.icon}
                                    color="#00C853"
                                />
                            </View>
                            <ThemedText
                                type="defaultSemiBold"
                                style={styles.featureCardTitle}
                            >
                                {feature.title}
                            </ThemedText>
                            <ThemedText
                                type="default"
                                style={styles.featureCardDescription}
                            >
                                {feature.description}
                            </ThemedText>
                        </View>
                    ))}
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
    plansContainer: {
        padding: 16,
    },
    planCard: {
        backgroundColor: "#FFFFFF",
        padding: 24,
        borderRadius: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
        position: "relative",
    },
    popularPlan: {
        borderWidth: 2,
        borderColor: "#FFD700",
        transform: [{ scale: 1.02 }],
    },
    popularBadge: {
        position: "absolute",
        top: -10,
        alignSelf: "center",
        backgroundColor: "#FFD700",
        paddingHorizontal: 16,
        paddingVertical: 4,
        borderRadius: 20,
    },
    popularText: {
        color: "#000000",
        fontSize: 12,
    },
    planName: {
        textAlign: "center",
        marginBottom: 16,
        color: "#333",
    },
    priceContainer: {
        flexDirection: "row",
        alignItems: "baseline",
        justifyContent: "center",
        marginBottom: 20,
    },
    price: {
        color: "#00C853",
        fontSize: 36,
    },
    period: {
        color: "#666",
        fontSize: 16,
        marginLeft: 4,
    },
    featuresList: {
        marginBottom: 16,
    },
    featureItem: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    featureText: {
        marginLeft: 8,
        fontSize: 14,
        color: "#666",
    },
    premiumFeatureText: {
        color: "#333",
        fontWeight: "500",
    },
    limitationsList: {
        marginBottom: 20,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: "#f0f0f0",
    },
    limitationItem: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    limitationText: {
        marginLeft: 8,
        fontSize: 14,
        color: "#999",
        textDecorationLine: "line-through",
    },
    planButton: {
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    primaryButton: {
        backgroundColor: "#00C853",
    },
    outlineButton: {
        backgroundColor: "transparent",
        borderWidth: 2,
        borderColor: "#00C853",
    },
    planButtonText: {
        fontSize: 16,
    },
    primaryButtonText: {
        color: "#FFFFFF",
    },
    outlineButtonText: {
        color: "#00C853",
    },
    featuresCard: {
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
    featuresTitle: {
        textAlign: "center",
        marginBottom: 20,
        color: "#333",
    },
    featuresGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    featureCard: {
        width: "48%",
        alignItems: "center",
        padding: 16,
        marginBottom: 16,
        backgroundColor: "rgba(0, 200, 83, 0.05)",
        borderRadius: 12,
    },
    featureIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "rgba(0, 200, 83, 0.1)",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 8,
    },
    featureCardTitle: {
        textAlign: "center",
        fontSize: 14,
        marginBottom: 4,
        color: "#333",
    },
    featureCardDescription: {
        textAlign: "center",
        fontSize: 12,
        color: "#666",
    },
});
