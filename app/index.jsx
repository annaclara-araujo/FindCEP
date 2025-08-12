
import { Text, View, StyleSheet, ImageBackground, Image } from "react-native";
import { Input } from "../components/input/input"
import { Botao } from "../components/botao/botao"

export default function Index() {
  return (
    <>
      {/* Logo com img de fundo */}
      <ImageBackground source={require('../assets/images/imgFundo.png')} style={styles.imgFundo}>
        <Image source={require('../assets/images/LogoFindCEP.png')} style={styles.Logo}></Image>
      </ImageBackground>

      {/* 2.Campo de consulta */}
      <View style={styles.container}>
        {/* 2.1. Titulo */}
        <Text style={styles.titulo}>Consulte seu CEP</Text>
        {/* 2.2. Input */}
        <Input/>
        {/* 2.3. Botao */}
        <Botao tituloBotao='Consultar'/>
      </View>









      {/* Card de informações */}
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
    flex: 1.5,
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 50,
    gap: 40
  },

  titulo: {
    fontSize: 25
  },
})