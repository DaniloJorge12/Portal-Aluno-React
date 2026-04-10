import { View, Text, StyleSheet } from 'react-native';

export default function InicioScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>🏫</Text>
            <Text style={styles.text}>Portal do Aluno</Text>
            <Text style={styles.subtitle}>Bem-Vindo ao app da sua escola!</Text>
            <Text style={styles.proposta}>Com esse novo app, você poderá se organizar, visualizando matérias e tarefas da escola</Text>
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
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1e40af',
    },
    subtitle: {
        fontSize: 20,
        color: '#64748b',
        marginTop: 8,
    },
    proposta: {
        fontSize: 12,
        color: '#000000',
        marginTop: 40,
        textAlign: 'center',
    },
});
