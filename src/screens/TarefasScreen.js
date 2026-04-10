import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function TarefasScreen() {
    const listaTarefas = [
        { id: 1, nome: 'Estudar Prova Ivonete', sobre: '15/04 - Simbolismo, Pré-Modernismo' },
        { id: 2, nome: 'Revisar conteúdos Química', sobre: 'Química Orgânica, Carbono' },
        { id: 3, nome: 'Perguntas Projeto', sobre: 'Alinhar ideias do Projeto Final de Back End' },
        { id: 4, nome: 'React Native', sobre: 'Criar páginas com Drawer' },
    ];

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.titulo}>📝 Minhas Tarefas</Text>

            <View style={styles.grid}>
                {listaTarefas.map((Tarefas) => (
                    <View key={Tarefas.id} style={styles.card}>
                        <Text style={styles.nome}>{Tarefas.nome}</Text>
                        <View style={styles.badgeContainer}>
                            <Text style={styles.badgeText}>{Tarefas.sobre}</Text>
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
