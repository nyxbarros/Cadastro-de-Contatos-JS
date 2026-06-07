import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    ScrollView,
    StyleSheet,
    Switch,
    Alert
} from 'react-native';
import { RadioButton } from 'react-native-paper';
import Checkbox from 'expo-checkbox';

export default function App() {
    // Estados para os campos do formulário
    const [nome, setNome] = useState('');
    const [cpf, setCpf] = useState('');
    const [telefone, setTelefone] = useState('');
    const [endereco, setEndereco] = useState('');
    const [sexo, setSexo] = useState(''); // 'M' ou 'F'
    const [aceitaTermos, setAceitaTermos] = useState(false);
    const [receberEmail, setReceberEmail] = useState(false);

    // Estado para lista de contatos
    const [contatos, setContatos] = useState([]);
    const [proximoId, setProximoId] = useState(1);

    // Função para formatar CPF enquanto digita
    function formatarCPF(valor) {
        let cpfNumerico = valor.replace(/\D/g, '');

        if (cpfNumerico.length <= 3) {
            return cpfNumerico;
        } else if (cpfNumerico.length <= 6) {
            return cpfNumerico.replace(/(\d{3})(\d+)/, '$1.$2');
        } else if (cpfNumerico.length <= 9) {
            return cpfNumerico.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
        } else {
            return cpfNumerico.replace(/(\d{3})(\d{3})(\d{3})(\d+)/, '$1.$2.$3-$4');
        }
    }

    // Função para formatar telefone enquanto digita
    function formatarTelefone(valor) {
        let telefoneNumerico = valor.replace(/\D/g, '');

        if (telefoneNumerico.length <= 2) {
            return `(${telefoneNumerico}`;
        } else if (telefoneNumerico.length <= 6) {
            return telefoneNumerico.replace(/(\d{2})(\d+)/, '($1) $2');
        } else if (telefoneNumerico.length <= 10) {
            return telefoneNumerico.replace(/(\d{2})(\d{4})(\d+)/, '($1) $2-$3');
        } else {
            return telefoneNumerico.replace(/(\d{2})(\d{5})(\d+)/, '($1) $2-$3');
        }
    }

    // Validação de CPF (função básica)
    function validarCPF(cpf) {
        const cpfLimpo = cpf.replace(/\D/g, '');

        if (cpfLimpo.length !== 11) {
            return false;
        }

        // Verifica se todos os dígitos são iguais
        if (/^(\d)\1+$/.test(cpfLimpo)) {
            return false;
        }

        // Validação simples - você pode implementar uma validação mais completa
        return true;
    }

    // Função acionada pelo botão
    function adicionarContato() {
        // Validações
        if (nome.trim() === '') {
            Alert.alert('Erro', 'Por favor, digite o nome!');
            return;
        }

        if (cpf.trim() === '') {
            Alert.alert('Erro', 'Por favor, digite o CPF!');
            return;
        }

        if (!validarCPF(cpf)) {
            Alert.alert('Erro', 'CPF inválido!');
            return;
        }

        if (telefone.trim() === '') {
            Alert.alert('Erro', 'Por favor, digite o telefone!');
            return;
        }

        if (endereco.trim() === '') {
            Alert.alert('Erro', 'Por favor, digite o endereço!');
            return;
        }

        if (sexo === '') {
            Alert.alert('Erro', 'Por favor, selecione o sexo!');
            return;
        }

        if (!aceitaTermos) {
            Alert.alert('Erro', 'Você deve aceitar os termos para continuar!');
            return;
        }

        // Cria objeto contato com todos os campos
        const novo = {
            id: proximoId,
            nome,
            cpf,
            telefone,
            endereco,
            sexo,
            receberEmail
        };

        // Adiciona ao array
        setContatos(contatos.concat(novo));
        setProximoId(proximoId + 1);

        // Limpa o formulário
        setNome('');
        setCpf('');
        setTelefone('');
        setEndereco('');
        setSexo('');
        setAceitaTermos(false);
        setReceberEmail(false);

        Alert.alert('Sucesso', 'Contato adicionado com sucesso!');
    }

    return (
        <ScrollView style={styles.scrollContainer}>
            <View style={styles.container}>
                {/* Título da aplicação */}
                <Text style={styles.titulo}>Cadastro de Contatos</Text>

                {/* Campo Nome */}
                <Text style={styles.label}>Nome *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Digite o nome completo"
                    value={nome}
                    onChangeText={setNome}
                />

                {/* Campo CPF */}
                <Text style={styles.label}>CPF *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="000.000.000-00"
                    value={cpf}
                    onChangeText={texto => setCpf(formatarCPF(texto))}
                    keyboardType="numeric"
                    maxLength={14}
                />

                {/* Campo Telefone */}
                <Text style={styles.label}>Telefone *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="(00) 00000-0000"
                    value={telefone}
                    onChangeText={texto => setTelefone(formatarTelefone(texto))}
                    keyboardType="phone-pad"
                    maxLength={15}
                />

                {/* Campo Endereço */}
                <Text style={styles.label}>Endereço *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Digite o endereço completo"
                    value={endereco}
                    onChangeText={setEndereco}
                    multiline
                />

                {/* Radio Button para Sexo */}
                <Text style={styles.label}>Sexo *</Text>
                <View style={styles.radioGroup}>
                    <View style={styles.radioOption}>
                        <RadioButton
                            value="Masculino"
                            status={sexo === 'Masculino ' ? 'checked' : 'unchecked'}
                            onPress={() => setSexo('M')}
                            color="#007AFF"
                        />
                        <Text style={styles.radioLabel}>Masculino</Text>
                    </View>

                    <View style={styles.radioOption}>
                        <RadioButton
                            value="Feminino"
                            status={sexo === 'Feminino' ? 'checked' : 'unchecked'}
                            onPress={() => setSexo('F')}
                            color="#007AFF"
                        />
                        <Text style={styles.radioLabel}>Feminino</Text>
                    </View>

                    <View style={styles.radioOption}>
                        <RadioButton
                            value="Outro"
                            status={sexo === 'Outro' ? 'checked' : 'unchecked'}
                            onPress={() => setSexo('F')}
                            color="#007AFF"
                        />
                        <Text style={styles.radioLabel}>Outro</Text>
                    </View>
                </View>

                {/* Checkbox para Aceitar Termos (obrigatório) */}
                <View style={styles.checkboxContainer}>
                    <Checkbox
                        value={aceitaTermos}
                        onValueChange={setAceitaTermos}
                        color={aceitaTermos ? '#007AFF' : undefined}
                    />
                    <Text style={styles.checkboxLabel}>
                        Aceito os Termos e Condições *
                    </Text>
                </View>

                {/* Checkbox para Receber Email (opcional) */}
                <View style={styles.checkboxContainer}>
                    <Checkbox
                        value={receberEmail}
                        onValueChange={setReceberEmail}
                        color={receberEmail ? '#007AFF' : undefined}
                    />
                    <Text style={styles.checkboxLabel}>
                        Quero receber informações por e-mail
                    </Text>
                </View>

                {/* Botão para adicionar contato */}
                <View style={styles.buttonContainer}>
                    <Button
                        title="Salvar Contato"
                        onPress={adicionarContato}
                        color="#007AFF"
                    />
                </View>

                {/* Lista de Contatos */}
                <Text style={styles.subtitulo}>Lista de Contatos Cadastrados</Text>
                <ScrollView style={styles.lista}>
                    {contatos.length === 0 ? (
                        <Text style={styles.emptyText}>
                            Nenhum contato cadastrado ainda.
                        </Text>
                    ) : (
                        contatos.map(contato => (
                            <View key={contato.id} style={styles.card}>
                                <Text style={styles.itemId}>#{contato.id}</Text>
                                <Text style={styles.itemNome}>{contato.nome}</Text>
                                <Text style={styles.itemInfo}>CPF: {contato.cpf}</Text>
                                <Text style={styles.itemInfo}>Telefone: {contato.telefone}</Text>
                                <Text style={styles.itemInfo}>Endereço: {contato.endereco}</Text>
                                <Text style={styles.itemInfo}>Sexo: {contato.sexo}</Text>
                                {contato.receberEmail && (
                                    <Text style={styles.itemInfoEmail}>
                                        ✓ Receberá informações por e-mail
                                    </Text>
                                )}
                            </View>
                        ))
                    )}
                </ScrollView>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        flex: 1,
        backgroundColor: '#f5f5f5'
    },
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 50,
        paddingBottom: 30
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#333'
    },
    subtitulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 10,
        color: '#333'
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 5,
        marginTop: 10,
        color: '#555'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        backgroundColor: '#fff',
        fontSize: 16
    },
    radioGroup: {
        flexDirection: 'row',
        marginBottom: 15,
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd'
    },
    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 30
    },
    radioLabel: {
        fontSize: 16,
        marginLeft: 5,
        color: '#333'
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd'
    },
    checkboxLabel: {
        fontSize: 15,
        marginLeft: 10,
        color: '#333',
        flex: 1
    },
    buttonContainer: {
        marginTop: 10,
        marginBottom: 20,
        borderRadius: 8,
        overflow: 'hidden'
    },
    lista: {
        maxHeight: 500,
        marginTop: 10
    },
    emptyText: {
        textAlign: 'center',
        color: '#999',
        fontSize: 16,
        marginTop: 20
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3
    },
    itemId: {
        fontSize: 14,
        color: '#007AFF',
        fontWeight: 'bold',
        marginBottom: 5
    },
    itemNome: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5
    },
    itemInfo: {
        fontSize: 14,
        color: '#666',
        marginTop: 3
    },
    itemInfoEmail: {
        fontSize: 12,
        color: '#4CAF50',
        marginTop: 5,
        fontStyle: 'italic'
    }
});