import React, { useState, useEffect, useContext } from "react";
import { UsuarioContext } from "../UsuarioContext";
import { enderecoServidor } from "../utils";
import {
  MdAdd,
  MdSave,
  MdEdit,
  MdClose,
  MdDelete,
  MdCreditCard,
  MdAccountBalance,
  MdEmail,
  MdFeaturedPlayList,
  MdAttachMoney,
  MdAutoGraph,
} from "react-icons/md";
import { useNavigate, useLocation } from "react-router-dom";
import Estilos from "../styles/Estilos";
import styles from "./Login.module.css";

export default function CadContas() {
  const { dadosUsuario } = useContext(UsuarioContext);

  const navigate = useNavigate();
  const location = useLocation();

  const [nome, setNome] = useState("");
  const [tipoConta, setTipoConta] = useState("CONTA_CORRENTE");
  const [saldoInicial, setSaldoInicial] = useState(0);

  const itemAlterar = location.itemAlterar || null;

  const botaoSalvar = async () => {
    if (nome.trim() == "") {
      alert("Informe o nome da conta");
      return;
    }
    const dados = {
      nome: nome,
      tipo_conta: tipoConta,
      saldo: parseFloat(saldoInicial) || 0,
      ativo: true,
    };

    try {
      let endpoint = `${enderecoServidor}/contas`;
      let metodo = "POST";

      // if (route.params && route.params.Conta) {
      //   endpoint = `${enderecoServidor}/contas/${route.params.Conta.id_conta}`;
      //   metodo = "PUT";
      // }

      const resposta = await fetch(endpoint, {
        method: metodo,
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${dadosUsuario.token}`,
        },
        body: JSON.stringify(dados),
      });

      if (resposta.ok) {
        alert("Conta cadastrada com sucesso!");
        navigate('/contas');
      }
    } catch (error) {
      alert("Erro ao salvar conta: " + error.message);
      console.error("Erro ao salvar conta: " + error.message);
    }
  };

  return (
    <div className="flex justify-center py-6 px-4">
      <section className="w-full max-w-lg bg-white p-8 rounded-lg shadow-lg text-indigo-800">
        {/* Cabeçalho */}
        <header className="flex items-center gap-2 mb-6 border-b border-indigo-200 pb-4">
          <MdCreditCard className="text-indigo-600 h-8 w-8" />
          <h2 className="text-2xl font-bold">Nova Conta</h2>
        </header>

        {/* Formulario de cadastro */}
        <div className="space-y-5">
          <label className={Estilos.labelCadastro}>Nome da Conta</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={Estilos.inputCadastro}
            placeholder="Ex: Carteira"
          />
          <label className={Estilos.labelCadastro}>Tipo Conta</label>
          <select
            value={tipoConta}
            onChange={(e) => setTipoConta(e.target.value)}
            className={Estilos.inputCadastro}
          >
            <option value="CONTA_CORRENTE">Conta Corrente</option>
            <option value="CARTÃO_CREDITO">Cartão de Crédito</option>
            <option value="CARTÃO_DEBITO">Cartão de Débito</option>
            <option value="POUPANCA">Poupança</option>
            <option value="INVESTIMENTO">Investimento</option>
            <option value="DINHEIRO">Dinheiro</option>
          </select>
          <label className={Estilos.labelCadastro}>Saldo Inicial</label>
          <input
            type="number"
            value={saldoInicial}
            onChange={(e) => setSaldoInicial(e.target.value)}
            className={Estilos.inputCadastro}
            placeholder="Ex: Carteira"
          />
          <div className="flex justify-end gap-3 mt-8">
            <button
              className={Estilos.botaoOutline}
              onClick={() => navigate("/contas")}
            >
              <MdClose /> Cancelar
            </button>
            <button className={Estilos.botao2} onClick={botaoSalvar}>
              <MdSave /> Salvar
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
