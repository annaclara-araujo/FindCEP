
import { Text, View, StyleSheet, ImageBackground, Image } from "react-native";
import { Input } from "../components/input/input"
import { Botao } from "../components/botao/botao"
import { Card } from "../components/card/card"
import { ScrollView } from "react-native";

export default function Index() {
  return (
    <>
      {/* Logo com img de fundo */}
      <ImageBackground source={require('../assets/images/imgFundo.png')} style={styles.imgFundo}>
        <Image source={require('../assets/images/LogoFindCEP.png')} style={styles.Logo}></Image>
      </ImageBackground>

      {/* 2.Campo de consulta */}
      <ScrollView style={styles.containerScroll}>
      <View style={styles.container}>
        {/* 2.1. Titulo */}
        <Text style={styles.titulo}>Consulte seu CEP</Text>
        {/* 2.2. Input */}
        <Input />
        {/* 2.3. Botao */}
        <Botao tituloBotao='Consultar' />
        {/* card de informacoes  */}
        <Card textoCard='Informações do CEP'/>
      </View>
      </ScrollView>
    </>
  );
}

//estilos dos meus componentes:
const styles = StyleSheet.create({
  imgFundo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%'
  },

  Logo: {
    width: 100,
    height: 120
  },

  container: {
    alignItems: "center",
    width:"100%",
    minHeight: "100%",
    gap: 40
  },

  containerScroll:{
    flex: 1.5,
    paddingTop: 50,
    height: '100%',
    paddingBottom: 180,
  },

  titulo: {
    fontSize: 25
  },
})