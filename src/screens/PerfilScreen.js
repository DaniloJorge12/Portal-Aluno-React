import { View, Text, StyleSheet } from 'react-native';

export default function PerfilScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>👤 Danpro</Text>
            <Text style={styles.text}>2TDS1 - Desenvolvimento de Sistemas</Text>
            <Text style={styles.subtitle}>"Um aluno dedicado a aprender e auxiliar outros colegas."</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f0f4ff',
    },
    emoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1e40af',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 12,
        color: '#64748b',
        marginTop: 8,
        textAlign: 'center',
    },
});
