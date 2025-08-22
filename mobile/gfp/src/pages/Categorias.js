import React, { useState, useEffect, useLayoutEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  RefreshControl,
  Modal,
  TextInput,
  Button,
  ScrollView,
  Alert,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Estilos, { corPrincipal, corSecundaria } from "../styles/Estilos";
import { enderecoServidor, listaCores, listaIcones } from "../utils";

const { width: screenWidth } = Dimensions.get("window");

export default function Categorias({ navigation }) {
  const [dadosLista, setDadosLista] = useState([]);
  const [usuario, setUsuario] = useState({});
  const [atualizando, setAtualizando] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalCoresVisible, setModalCoresVisible] = useState(false);
  const [modalIconesVisible, setModalIconesVisible] = useState(false);
  const [nomeCategoria, setNomeCategoria] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);
  const [corSelecionada, setCorSelecionada] = useState("#8470FF");
  const [iconeSelecionado, setIconeSelecionado] = useState("category");

  // Cores disponíveis para seleção
  const coresDisponiveis = listaCores;

  // Ícones disponíveis para seleção
  const iconesDisponiveis = listaIcones;

  const buscarDadosAPI = async () => {
    try {
      const resposta = await fetch(`${enderecoServidor}/categorias`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${usuario.token}`,
        },
      });
      const dados = await resposta.json();
      setDadosLista(dados);
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    }
  };

  useEffect(() => {
    buscarUsuarioLogado();
  }, []);

  useEffect(() => {
    if (usuario.token) {
      buscarDadosAPI();
    }
  }, [usuario]);

  const buscarUsuarioLogado = async () => {
    const usuarioLogado = await AsyncStorage.getItem("UsuarioLogado");
    if (usuarioLogado) {
      setUsuario(JSON.parse(usuarioLogado));
    } else {
      navigation.navigate("Login");
    }
  };

  const botaoCancelar = () => {
    setModalVisible(false);
    setNomeCategoria("");
    setCategoriaSelecionada(null);
    setCorSelecionada("#8470FF");
    setIconeSelecionado("category");
  };

  const botaoExcluir = async (id) => {
    Alert.alert(
      "Confirmar Exclusão",
      "Tem certeza que deseja excluir esta categoria?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              const resposta = await fetch(
                `${enderecoServidor}/categorias/${id}`,
                {
                  method: "DELETE",
                  headers: {
                    Authorization: `Bearer ${usuario.token}`,
                  },
                }
              );

              if (resposta.ok) {
                buscarDadosAPI();
              }
            } catch (error) {
              console.error("Erro ao excluir:", error);
            }
          },
        },
      ]
    );
  };

  const exibirItemLista = ({ item, index }) => {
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
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 15,
            minHeight: 80,
          }}
        >
          {/* Ícone da categoria */}
          <View
            style={{
              backgroundColor: item.cor || "#8470FF",
              width: 50,
              height: 50,
              borderRadius: 25,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 15,
              elevation: 3,
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 1,
              },
              shadowOpacity: 0.22,
              shadowRadius: 2.22,
              flexShrink: 0,
            }}
          >
            <MaterialIcons
              name={item.icone || "category"}
              size={24}
              color={"#fff"}
            />
          </View>

          {/* Informações da categoria */}
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              marginRight: 10,
              minWidth: 0, // Importante para permitir que o texto quebre
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "bold",
                color: "#333",
                marginBottom: 4,
                flexWrap: "wrap",
              }}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {item.nome}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: "#666",
                fontWeight: "500",
                marginBottom: 2,
              }}
            >
              Gastos: R$ 0,00
            </Text>
            <Text
              style={{
                fontSize: 11,
                color: "#999",
              }}
            >
              {item.tipo_transacao || "SAÍDA"}
            </Text>
          </View>

          {/* Botões de ação */}
          <View
            style={{
              flexDirection: screenWidth < 350 ? "column" : "row",
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            <TouchableOpacity
              style={{
                backgroundColor: "#f8f9fa",
                padding: 10,
                borderRadius: 20,
                marginRight: screenWidth < 350 ? 0 : 8,
                marginBottom: screenWidth < 350 ? 8 : 0,
                elevation: 2,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.18,
                shadowRadius: 1.5,
              }}
              onPress={() => botaoEditar(item)}
            >
              <MaterialIcons name="edit" size={18} color={corPrincipal} />
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: "#ffe6e6",
                padding: 10,
                borderRadius: 20,
                elevation: 2,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.18,
                shadowRadius: 1.5,
              }}
              onPress={() => botaoExcluir(item.id_categoria)}
            >
              <MaterialIcons name="delete" size={18} color={"#ff4757"} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            padding: 8,
            borderRadius: 20,
            marginRight: 15,
          }}
        >
          <MaterialIcons
            name="add"
            size={28}
            color="#fff"
            onPress={() => {
              setCorSelecionada("#8470FF");
              setIconeSelecionado("category");
              setModalVisible(true);
            }}
          />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const botaoEditar = (item) => {
    setCategoriaSelecionada(item);
    setNomeCategoria(item.nome);
    setCorSelecionada(item.cor || "#8470FF");
    setIconeSelecionado(item.icone || "category");
    setModalVisible(true);
  };

  const botaoSalvar = async () => {
    if (!nomeCategoria.trim()) {
      Alert.alert("Erro", "Por favor, insira um nome para a categoria.");
      return;
    }

    try {
      const dados = {
        nome: nomeCategoria,
        tipo_transacao: "SAIDA",
        id_usuario: usuario.id_usuario,
        cor: corSelecionada,
        icone: iconeSelecionado,
      };

      let endpoint = `${enderecoServidor}/categorias`;
      let metodo = "POST";

      if (categoriaSelecionada) {
        endpoint = `${enderecoServidor}/categorias/${categoriaSelecionada.id_categoria}`;
        metodo = "PUT";
      }

      const resposta = await fetch(endpoint, {
        method: metodo,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${usuario.token}`,
        },
        body: JSON.stringify(dados),
      });

      if (resposta.ok) {
        Alert.alert("Sucesso", "Categoria salva com sucesso!");
        setModalVisible(false);
        setNomeCategoria("");
        setCorSelecionada("#8470FF");
        setIconeSelecionado("category");
        buscarDadosAPI();
        setCategoriaSelecionada(null);
      }
    } catch (error) {
      Alert.alert("Erro", "Erro ao salvar categoria: " + error);
      console.error("Erro ao salvar categoria:", error);
    }
  };

  const selecionarCor = (cor) => {
    setCorSelecionada(cor);
    setModalCoresVisible(false);
  };

  const selecionarIcone = (icone) => {
    setIconeSelecionado(icone);
    setModalIconesVisible(false);
  };

  const renderizarCor = ({ item }) => (
    <TouchableOpacity
      style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: item,
        margin: 4,
        borderWidth: corSelecionada === item ? 3 : 1,
        borderColor: corSelecionada === item ? "#000" : "#fff",
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      }}
      onPress={() => selecionarCor(item)}
    />
  );

  const renderizarIcone = ({ item }) => (
    <TouchableOpacity
      style={{
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: iconeSelecionado === item ? corSelecionada : "#f5f5f5",
        alignItems: "center",
        justifyContent: "center",
        margin: 4,
        borderWidth: iconeSelecionado === item ? 2 : 1,
        borderColor: iconeSelecionado === item ? "#000" : "#e0e0e0",
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      }}
      onPress={() => selecionarIcone(item)}
    >
      <MaterialIcons
        name={item}
        size={22}
        color={iconeSelecionado === item ? "#fff" : "#666"}
      />
    </TouchableOpacity>
  );

  const renderizarListaVazia = () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 50,
      }}
    >
      <MaterialIcons name="category" size={80} color="#ddd" />
      <Text
        style={{
          fontSize: 18,
          color: "#999",
          marginTop: 20,
          textAlign: "center",
          paddingHorizontal: 20,
        }}
      >
        Nenhuma categoria encontrada
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: "#bbb",
          marginTop: 8,
          textAlign: "center",
          paddingHorizontal: 20,
        }}
      >
        Toque no + para criar sua primeira categoria
      </Text>
    </View>
  );

  return (
    <View style={[Estilos.conteudoHeader, { backgroundColor: "#f5f6fa" }]}>
      <View style={Estilos.conteudoCorpo}>
        <FlatList
          data={dadosLista}
          renderItem={exibirItemLista}
          keyExtractor={(item) => item.id_categoria?.toString()}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={buscarDadosAPI}
              colors={[corPrincipal]}
              tintColor={corPrincipal}
            />
          }
          ListEmptyComponent={renderizarListaVazia}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingVertical: 10,
            flexGrow: 1,
          }}
        />
      </View>

      {/* Modal Principal da Categoria */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingVertical: 20,
          }}
        >
          <View
            style={[
              Estilos.modalConteudo,
              {
                width: "100%",
                maxWidth: 400,
                backgroundColor: "#ffffff",
                borderRadius: 20,
                elevation: 10,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 4,
                },
                shadowOpacity: 0.3,
                shadowRadius: 5,
              },
            ]}
          >
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                alignItems: "center",
                paddingVertical: 20,
                paddingHorizontal: 20,
              }}
            >
              <Text
                style={{
                  textAlign: "center",
                  fontSize: 22,
                  fontWeight: "bold",
                  color: "#333",
                  marginBottom: 20,
                }}
              >
                {categoriaSelecionada ? "Editar Categoria" : "Nova Categoria"}
              </Text>

              {/* Prévia da Categoria */}
              <View
                style={{
                  alignItems: "center",
                  marginBottom: 20,
                  width: "100%",
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    marginBottom: 12,
                    textAlign: "center",
                    color: "#555",
                  }}
                >
                  Prévia
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "#f8f9fa",
                    padding: 15,
                    borderRadius: 15,
                    width: "100%",
                    borderWidth: 1,
                    borderColor: "#e9ecef",
                    minHeight: 60,
                  }}
                >
                  <View
                    style={{
                      backgroundColor: corSelecionada,
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 12,
                      elevation: 2,
                      shadowColor: "#000",
                      shadowOffset: {
                        width: 0,
                        height: 1,
                      },
                      shadowOpacity: 0.2,
                      shadowRadius: 2,
                      flexShrink: 0,
                    }}
                  >
                    <MaterialIcons
                      name={iconeSelecionado}
                      size={22}
                      color={"#fff"}
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 15,
                      flex: 1,
                      color: "#333",
                      fontWeight: "600",
                    }}
                    numberOfLines={2}
                    ellipsizeMode="tail"
                  >
                    {nomeCategoria || "Nome da Categoria"}
                  </Text>
                </View>
              </View>

              {/* Input do Nome */}
              <TextInput
                style={{
                  width: "100%",
                  backgroundColor: "#f8f9fa",
                  borderRadius: 12,
                  paddingVertical: 12,
                  paddingHorizontal: 15,
                  fontSize: 15,
                  borderWidth: 1,
                  borderColor: "#e9ecef",
                  marginBottom: 20,
                  color: "#333",
                  textAlign: "left",
                }}
                placeholder="Nome da Categoria"
                placeholderTextColor={"#aaa"}
                value={nomeCategoria}
                onChangeText={setNomeCategoria}
                multiline={false}
              />

              {/* Seletores de Cor e Ícone */}
              <View
                style={{
                  flexDirection: screenWidth < 350 ? "column" : "row",
                  justifyContent: "space-between",
                  width: "100%",
                  marginBottom: 25,
                  gap: 12,
                }}
              >
                {/* Botão Selecionar Cor */}
                <TouchableOpacity
                  style={{
                    flex: screenWidth < 350 ? 0 : 1,
                    width: screenWidth < 350 ? "100%" : "auto",
                    backgroundColor: "#f8f9fa",
                    padding: 15,
                    borderRadius: 15,
                    alignItems: "center",
                    borderWidth: 1,
                    borderColor: "#e9ecef",
                    elevation: 1,
                    shadowColor: "#000",
                    shadowOffset: {
                      width: 0,
                      height: 1,
                    },
                    shadowOpacity: 0.1,
                    shadowRadius: 1,
                  }}
                  onPress={() => setModalCoresVisible(true)}
                >
                  <View
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 15,
                      backgroundColor: corSelecionada,
                      marginBottom: 8,
                      elevation: 2,
                      shadowColor: "#000",
                      shadowOffset: {
                        width: 0,
                        height: 1,
                      },
                      shadowOpacity: 0.2,
                      shadowRadius: 2,
                    }}
                  />
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "600",
                      color: "#333",
                      textAlign: "center",
                    }}
                  >
                    Escolher Cor
                  </Text>
                </TouchableOpacity>

                {/* Botão Selecionar Ícone */}
                <TouchableOpacity
                  style={{
                    flex: screenWidth < 350 ? 0 : 1,
                    width: screenWidth < 350 ? "100%" : "auto",
                    backgroundColor: "#f8f9fa",
                    padding: 15,
                    borderRadius: 15,
                    alignItems: "center",
                    borderWidth: 1,
                    borderColor: "#e9ecef",
                    elevation: 1,
                    shadowColor: "#000",
                    shadowOffset: {
                      width: 0,
                      height: 1,
                    },
                    shadowOpacity: 0.1,
                    shadowRadius: 1,
                  }}
                  onPress={() => setModalIconesVisible(true)}
                >
                  <View
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 15,
                      backgroundColor: corSelecionada,
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 8,
                      elevation: 2,
                      shadowColor: "#000",
                      shadowOffset: {
                        width: 0,
                        height: 1,
                      },
                      shadowOpacity: 0.2,
                      shadowRadius: 2,
                    }}
                  >
                    <MaterialIcons
                      name={iconeSelecionado}
                      size={18}
                      color="#fff"
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "600",
                      color: "#333",
                      textAlign: "center",
                    }}
                  >
                    Escolher Ícone
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Botões */}
              <View
                style={{
                  flexDirection: screenWidth < 350 ? "column" : "row",
                  justifyContent: "space-between",
                  width: "100%",
                  marginTop: 10,
                  gap: 12,
                }}
              >
                <TouchableOpacity
                  style={{
                    backgroundColor: "#6c757d",
                    paddingVertical: 12,
                    paddingHorizontal: 20,
                    borderRadius: 20,
                    flex: screenWidth < 350 ? 0 : 1,
                    width: screenWidth < 350 ? "100%" : "auto",
                    alignItems: "center",
                    elevation: 2,
                    shadowColor: "#000",
                    shadowOffset: {
                      width: 0,
                      height: 1,
                    },
                    shadowOpacity: 0.2,
                    shadowRadius: 2,
                  }}
                  onPress={botaoCancelar}
                >
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 15,
                      fontWeight: "600",
                    }}
                  >
                    Cancelar
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    backgroundColor: corPrincipal,
                    paddingVertical: 12,
                    paddingHorizontal: 20,
                    borderRadius: 20,
                    flex: screenWidth < 350 ? 0 : 1,
                    width: screenWidth < 350 ? "100%" : "auto",
                    alignItems: "center",
                    elevation: 2,
                    shadowColor: "#000",
                    shadowOffset: {
                      width: 0,
                      height: 1,
                    },
                    shadowOpacity: 0.2,
                    shadowRadius: 2,
                  }}
                  onPress={botaoSalvar}
                >
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 15,
                      fontWeight: "600",
                    }}
                  >
                    Salvar
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Modal de Seleção de Cores */}
      <Modal
        visible={modalCoresVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalCoresVisible(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 20,
              padding: 20,
              width: "100%",
              maxWidth: Math.min(350, screenWidth - 40),
              maxHeight: "70%",
              elevation: 10,
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 4,
              },
              shadowOpacity: 0.3,
              shadowRadius: 5,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                textAlign: "center",
                marginBottom: 20,
                color: "#333",
              }}
            >
              Escolha uma Cor
            </Text>

            <View
              style={{
                maxHeight: 300,
                width: "100%",
              }}
            >
              <FlatList
                data={coresDisponiveis}
                renderItem={renderizarCor}
                keyExtractor={(item) => item}
                numColumns={5}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  paddingVertical: 5,
                  alignItems: "center",
                }}
                columnWrapperStyle={{
                  justifyContent: "space-around",
                  marginVertical: 5,
                }}
                style={{
                  width: "100%",
                }}
              />
            </View>

            <TouchableOpacity
              style={{
                backgroundColor: "#6c757d",
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 15,
                alignItems: "center",
                marginTop: 15,
                elevation: 2,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.2,
                shadowRadius: 2,
              }}
              onPress={() => setModalCoresVisible(false)}
            >
              <Text
                style={{
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: "600",
                }}
              >
                Fechar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal de Seleção de Ícones */}
      <Modal
        visible={modalIconesVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalIconesVisible(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 20,
              padding: 20,
              width: "100%",
              maxWidth: Math.min(350, screenWidth - 40),
              maxHeight: "70%",
              elevation: 10,
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 4,
              },
              shadowOpacity: 0.3,
              shadowRadius: 5,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                textAlign: "center",
                marginBottom: 20,
                color: "#333",
              }}
            >
              Escolha um Ícone
            </Text>

            <View
              style={{
                maxHeight: 350,
                width: "100%",
              }}
            >
              <FlatList
                data={iconesDisponiveis}
                renderItem={renderizarIcone}
                keyExtractor={(item) => item}
                numColumns={5}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  paddingVertical: 5,
                  alignItems: "center",
                }}
                columnWrapperStyle={{
                  justifyContent: "space-around",
                  marginVertical: 5,
                }}
                style={{
                  width: "100%",
                }}
              />
            </View>

            <TouchableOpacity
              style={{
                backgroundColor: "#6c757d",
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 15,
                alignItems: "center",
                marginTop: 15,
                elevation: 2,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.2,
                shadowRadius: 2,
              }}
              onPress={() => setModalIconesVisible(false)}
            >
              <Text
                style={{
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: "600",
                }}
              >
                Fechar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
