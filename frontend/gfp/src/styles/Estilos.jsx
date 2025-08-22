export const corPrincipal = '#59b6ff';
export const corSecundaria = '#706ef9';
export const corTextos = '#f2f2f2';
export const corFundo = '#0d0d0d';
export const corFundo2 = '#262626';


const Estilos = {
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        flexDirection: 'column',
    },
    conteudo : {
        flex: 1,
        width: '100%',
        backgroundColor: corFundo,
        
    },
    titulo: {
        textAlign: "center",
        fontSize: 40,
        color: "#2C3E50", // Azul-escuro para um visual elegante
        fontWeight: "bold",
        marginBottom: 25,
        letterSpacing: 1, // Espaçamento entre letras para refinamento
    },
    texto: {
        textAlign: "center",
        fontSize: 20,
        color: "#2C3E50", // Azul-escuro para um visual elegante
        fontWeight: "bold",
        marginBottom: 25,
        letterSpacing: 1, // Espaçamento entre letras para refinamento
    },

    botao: {
        backgroundColor: "#2C3E50",
        color: "#fff",
        padding: 10,
        borderRadius: 5,
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 20,
        width: 150,
        textAlign: "center",
        textTransform: "uppercase",
        letterSpacing: 1,
        cursor: "pointer",
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 50,
        padding: 15,
        marginBottom: 10,
        width: '80%',
        fontSize: 16,
        color: '#333',
        borderWidth: 1,
        borderColor: '#ccc',
        borderStyle: 'solid',
        justifyContent: 'center',
        alignItems: 'center',
    },
    botaoCadastro:'sm:w-auto bg-indigo-400 text-white px-4 py-2 rounded-lg border-2 border-indigo-500 hover:border-indigo-600 hover:bg-indigo-700 hover:scale-105 duration-300 items-center flex justify-center shadow-sm cursor-pointer',
    linhaListagem: 'flex items-center p-3 bg-indigo-50 rounded-lg border border-indigo-200 hover:shadow-md transition-shadow my-2',
    botaoAlterar: 'flex items-center p-1 text-indigo-500 bg-indigo-200 hover:bg-indigo-300 duration-300 rounded-md transition-colors',
    botaoExcluir: 'flex items-center p-1 text-red-500 bg-red-100 hover:bg-red-200 duration-300 rounded-md transition-colors',
    labelCadastro: 'block mb-1 font-medium text-indigo-700',
    inputCadastro: 'w-full border border-indigo-300 px-4 py-2 rounded-2xl shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500',
    botaoOutline: 'flex items-center gap-2 px-2 py-2 bg-rose-400 border-2 border-rose-500 rounded-2xl hover:bg-rose-500 hover:bg-rose-700 hover:scale-105 duration-300 text-white',
    botao2: 'flex items-center gap-2 px-2 py-2 bg-indigo-400 border-2 border-indigo-500 rounded-2xl hover:bg-indigo-500 hover:bg-indigo-700 hover:scale-105 duration-300 text-white',
}

export default Estilos;