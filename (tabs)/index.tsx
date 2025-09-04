import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useState, useContext } from "react";
import { StatusBar, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/telaInicial/Header";
import TruffleTypeScroll from "../../components/telaInicial/TruffleTypeScroll";
import { buscarTrufas } from "../../utils/storage";
import { Trufa, Venda } from "../../utils/types";
import { AuthContext } from "../context/AuthContext";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const [trufas, setTrufas] = useState<Trufa[]>([]);
  const [quantidadesVendidas, setQuantidadesVendidas] = useState<{ [trufaId: string]: number }>({});
  const [usuario, setUsuario] = useState<{ nome: string; email: string } | null>(null);
  const [carregandoUsuario, setCarregandoUsuario] = useState(true);

  const { setUserLoggedIn } = useContext(AuthContext);
  const router = useRouter();

  const carregarUsuario = async () => {
    try {
      const dados = await AsyncStorage.getItem("usuario");
      if (!dados) {
        router.replace("/login");
        return;
      }
      setUsuario(JSON.parse(dados));
    } catch (error) {
      console.error("Erro ao carregar usuário:", error);
    } finally {
      setCarregandoUsuario(false);
    }
  };

  const carregarTrufas = async () => {
    try {
      const lista = await buscarTrufas();
      setTrufas(lista);
    } catch (error) {
      console.error("Erro ao carregar trufas:", error);
      setTrufas([]);
    }
  };

  const carregarVendas = async () => {
    try {
      const hoje = new Date().toISOString().split("T")[0];
      const dadosVendas = await AsyncStorage.getItem("vendas");
      const listaVendas: Venda[] = dadosVendas ? JSON.parse(dadosVendas) : [];
      const vendasHoje = listaVendas.filter((v) => v.data === hoje);

      const agrupadas = vendasHoje.reduce(
        (acc: { [trufaId: string]: number }, venda) => {
          acc[venda.trufaId] = (acc[venda.trufaId] || 0) + venda.quantidade;
          return acc;
        },
        {}
      );

      setQuantidadesVendidas(agrupadas);
    } catch (error) {
      console.error("Erro ao carregar vendas:", error);
    }
  };

  // Atualiza dados quando a tela ganha foco
  useFocusEffect(
    useCallback(() => {
      const inicializar = async () => {
        await carregarUsuario();
        if (usuario) {
          await carregarTrufas();
          await carregarVendas();
        }
      };
      inicializar();
    }, [])
  );

  // Funções de estoque e venda
  const excluirTrufa = async (id: string) => {
    const novaLista = trufas.filter((t) => t.id !== id);
    await AsyncStorage.setItem("trufas", JSON.stringify(novaLista));
    setTrufas(novaLista);
  };

  const adicionarEstoque = async (id: string) => {
    const atualizadas = trufas.map((t) =>
      t.id === id ? { ...t, quantidadeEstoque: (t.quantidadeEstoque || 0) + 1 } : t
    );
    await AsyncStorage.setItem("trufas", JSON.stringify(atualizadas));
    setTrufas(atualizadas);
  };

  const atualizarQuantidadeVendida = async (id: string, delta: number) => {
    const atualizadas = trufas.map((t) =>
      t.id === id
        ? { ...t, quantidadeVendida: Math.max((t.quantidadeVendida || 0) + delta, 0) }
        : t
    );
    await AsyncStorage.setItem("trufas", JSON.stringify(atualizadas));
    setTrufas(atualizadas);
  };

  if (carregandoUsuario) return null; // ou mostrar loading

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <Header usuario={usuario} />

      <TruffleTypeScroll
        trufas={trufas}
        onExcluir={excluirTrufa}
        onRegistrarVenda={() => {}}
        onAdicionarEstoque={adicionarEstoque}
        onAtualizarQuantidade={atualizarQuantidadeVendida}
        quantidadesVendidas={quantidadesVendidas}
        onAtualizarTrufa={carregarTrufas}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
  },
});
