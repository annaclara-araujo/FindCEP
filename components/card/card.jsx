import { Text, View, StyleSheet, ScrollView } from "react-native"



export const Card = ({ textoCard }) => {
    return (
        <View style={styles.card} s>
            <Text style={styles.textoCard}>{textoCard}</Text>
            <View>
                <Text style={styles.tituloValor}>CEP:</Text>
                <Text style={styles.valor}>Dado 01</Text>
            </View>
            <View>
                <Text style={styles.tituloValor}>Logradouro:</Text>
                <Text style={styles.valor}>Dado 02</Text>
            </View>
            <View>
                <Text style={styles.tituloValor}>Bairro:</Text>
                <Text style={styles.valor}>Dado 03</Text>
            </View>
            <View>
                <Text style={styles.tituloValor}>UF</Text>
                <Text style={styles.valor}>Dado 04</Text>
            </View>
            <View>
                <Text style={styles.tituloValor}>Estado:</Text>
                <Text style={styles.valor}>Dado 05</Text>
            </View>
            <View>
                <Text style={styles.tituloValor}>Região:</Text>
                <Text style={styles.valor}>Dado 06</Text>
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
        gap: 20,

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