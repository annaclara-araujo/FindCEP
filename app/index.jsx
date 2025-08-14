
import { Text, View, StyleSheet, ImageBackground, Image } from "react-native";
import { Input } from "../components/input/input"
import { Botao } from "../components/botao/botao"
import { Card } from "../components/card/card"
import { ScrollView } from "react-native"
import axios from "axios"
import {useState} from "react"

export default function Index() {

  const [cep, setCep] = useState("")
  const [jsonCep, setJsonCep] = useState({});

  async function ConsultarCep() {
    try {
      if (cep !== "" && cep.length === 8){
        const resposta = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
        //console.log(resposta.data)
        setJsonCep(resposta.data)
        //console.log(jsonCep.logradouro)
      }else{
        alert("o CEP esta incorreto. Digite 8 numeros")
      }
    } catch (error) {
      console.log(error);
    }
  }







  return (
    <>
    <View style={styles.banner}>
      {/* Logo com img de fundo */}
      <ImageBackground source={require('../assets/images/imgFundo.png')} style={styles.imgFundo}>
        <Image source={require('../assets/images/LogoFindCEP.png')} style={styles.Logo}></Image>
      </ImageBackground>
    </View>
      {/* 2.Campo de consulta */}
      <ScrollView style={styles.containerScroll}>
      <View style={styles.container}>
        {/* 2.1. Titulo */}
        <Text style={styles.titulo}>Consulte seu CEP</Text>
        {/* 2.2. Input */}
        <Input 
          valorCep={cep}
          onChangeValorCep={e => {setCep(e); console.log(e);}}
        
        
        />
        {/* 2.3. Botao */}
        <Botao tituloBotao='Consultar' onPress={ConsultarCep} />
        {/* card de informacoes  */}
        {jsonCep. cep && (<Card textoCard='Informações do CEP'
        cep = {jsonCep.cep}
        logradouro={jsonCep.logradouro}
        bairro={jsonCep.bairro}
        uf={jsonCep.uf}
        estado={jsonCep.estado}
        regiao={jsonCep.regiao}
        />)}
        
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
  banner:{
    height:"33%",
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
    fontSize: 25,
    fontFamily: "Poppins-Bold",
    color: "black"
  },
})