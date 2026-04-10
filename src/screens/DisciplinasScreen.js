import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function DisciplinasScreen() {
    const listaDisciplinas = [
        { id: 1, nome: 'Matemática', area: 'José Pereira', icone: '📐' },
        { id: 2, nome: 'Português', area: 'Ivonete Pereira', icone: '📚' },
        { id: 3, nome: 'Banco de Dados', area: 'Felipe Mamprim', icone: '🗄️' },
        { id: 4, nome: 'React Native', area: 'Eduardo Correia', icone: '📱' },
    ];

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.titulo}>📚 Minhas Disciplinas</Text>

            <View style={styles.grid}>
                {listaDisciplinas.map((disciplina) => (
                    <View key={disciplina.id} style={styles.card}>
                        <Text style={styles.icone}>{disciplina.icone}</Text>
                        <Text style={styles.nome}>{disciplina.nome}</Text>
                        <View style={styles.badgeContainer}>
                            <Text style={styles.badgeText}>{disciplina.area}</Text>
                        </View>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#f0f4ff',
        alignItems: 'center',
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1e40af',
        marginBottom: 20,
        marginTop: 40,
    },
    grid: {
        width: '100%',
        justifyContent: 'space-between',
    },
    card: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
        alignItems: 'center',
    },
    icone: {
        fontSize: 32,
        marginBottom: 8,
    },
    nome: {
        fontSize: 16,
        fontWeight: '600',
        color: '#334155',
        textAlign: 'center',
        marginBottom: 8,
    },
    badgeContainer: {
        backgroundColor: '#e2e8f0',
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 20,
    },
    badgeText: {
        fontSize: 12,
        color: '#64748b',
        fontWeight: 'bold',
    },
});
