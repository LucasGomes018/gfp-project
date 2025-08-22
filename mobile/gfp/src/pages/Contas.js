import React, { useState, useEffect, useLayoutEffect } from "react";
import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Estilos, { corPrincipal, corSecundaria } from "../styles/Estilos";
import { enderecoServidor } from "../utils";
import { useIsFocused } from "@react-navigation/native";

export default function Contas({ navigation }) {
  const [dadosLista, setDadosLista] = useState([]);
  const [usuario, setUsuario] = useState(null);

  // Hook para verificar se a tela está em foco
  const isFocused = useIsFocused();

  const buscarDadosAPI = async () => {
    try {
      const resposta = await fetch(`${enderecoServidor}/contas`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${usuario.token}`,
          "Content-Type": "application/json",
        },
      });
      const dados = await resposta.json();
      setDadosLista(dados);
    } catch (error) {
      console.error("Erro ao buscar dados", error);
    }
  };

  // Executa essa função quando o componente é criado [] vazio
  useEffect(() => {
    buscarUsuarioLogado();
  }, []);

  // Executa essa função quando o usuario é alterado
  useEffect(() => {
    if (isFocused == true) {
      buscarDadosAPI();
    }
  }, [usuario, isFocused]);

  const buscarUsuarioLogado = async () => {
    const usuarioLogado = await AsyncStorage.getItem("UsuarioLogado");
    if (usuarioLogado) {
      setUsuario(JSON.parse(usuarioLogado));
    } else {
      navigation.navigate("Login");
    }
  };

  // buscarUsuarioLogado();

  const botaoExcluir = async (id) => {
    try {
      const resposta = await fetch(`${enderecoServidor}/contas/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${usuario.token}`,
        },
      });

      if (resposta.ok) {
        buscarDadosAPI();
      }
    } catch (error) {
      console.error("Erro ao excluir", error);
    }
  };

  const exibirItemLista = ({ item }) => {
    return (
      <View
        style={{
          backgroundColor: "#fff",
          marginHorizontal: 15,
          marginVertical: 8,
          borderRadius: 20,
          elevation: 4,
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.1,
          shadowRadius: 3.84,
          overflow: "hidden",
        }}
      >
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 20,
            minHeight: 80,
          }}
          activeOpacity={0.7}
        >
          <Image
            source={require("../assets/logo2.png")}
            style={Estilos.imagemLista}
          />
          <View style={Estilos.textContainer}>
            <Text>{item.tipo_conta}</Text>
            <Text style={Estilos.nomeLista}>{item.nome}</Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <TouchableOpacity
              style={{
                backgroundColor: "#f8f9fa",
                padding: 12,
                borderRadius: 25,
                marginRight: 10,
                elevation: 2,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.18,
                shadowRadius: 1.5,
              }}
              onPress={() => navigation.navigate("CadContas", { Conta: item })}
            >
              <MaterialIcons name="edit" size={20} color={corPrincipal} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                backgroundColor: "#ffe6e6",
                padding: 12,
                borderRadius: 25,
                elevation: 2,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.18,
                shadowRadius: 1.5,
              }}
              onPress={() => botaoExcluir(item.id_conta)}
            >
              <MaterialIcons name="delete" size={20} color={"#ff4757"} />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => navigation.navigate("CadContas")}>
          <MaterialIcons
            name="add"
            size={28}
            color="#fff"
            style={{ marginRight: 20 }}
          />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  return (
    <View style={Estilos.conteudoHeader}>
      <View style={Estilos.conteudoCorpo}>
        <Text>Contas</Text>
        <FlatList
          data={dadosLista}
          renderItem={exibirItemLista}
          keyExtractor={(item) => item.id_conta.toString()}
        />
      </View>
    </View>
  );
}