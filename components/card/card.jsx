import { Text, View, StyleSheet, ScrollView } from "react-native"



export const Card = ({ textoCard, cep, logradouro, bairro, uf, estado, regiao }) => {
    return (
        <View style={styles.card} s>
            <Text style={styles.textoCard}>{textoCard}</Text>
            <View>
                <Text style={styles.tituloValor}>CEP:</Text>
                <Text style={styles.valor}>{cep}</Text>
            </View>
            <View>
                <Text style={styles.tituloValor}>Logradouro:</Text>
                <Text style={styles.valor}>{logradouro}</Text>
            </View>
            <View>
                <Text style={styles.tituloValor}>Bairro:</Text>
                <Text style={styles.valor}>{bairro}</Text>
            </View>
            <View>
                <Text style={styles.tituloValor}>UF</Text>
                <Text style={styles.valor}>{uf}</Text>
            </View>
            <View>
                <Text style={styles.tituloValor}>Estado:</Text>
                <Text style={styles.valor}>{estado}</Text>
            </View>
            <View>
                <Text style={styles.tituloValor}>Região:</Text>
                <Text style={styles.valor}>{regiao}</Text>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        width: '70%',
        padding: 20,
        minHeight: '10%',
        boxShadow: 'rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px',
        borderRadius: 7,
        height:500,
        gap: 20,
        marginBottom:100,

        // textShadowOffset: { width: 0, height:2 },
        // shadowOpacity: 0.5,
        // shadowRadius: 2,
        // elevation:2
    },
    textoCard: {
        color: '#000000',
        fontSize: 16,
    },
    tituloValor: {
        fontWeight: 600,

    }
})