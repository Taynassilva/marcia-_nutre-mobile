import React, { useState } from 'react';

// Estilos em linha para o componente App
const styles = {
  body: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f7f7f7',
    margin: 0,
    padding: 0,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    minHeight: '100vh',
    overflowY: 'auto', // Garante que a rolagem vertical funcione
  },
  app: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1)',
    width: '90%',
    maxWidth: '900px',
    padding: '40px',
    boxSizing: 'border-box',
    marginTop: '50px',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px', // Ajustei o espaço entre as seções
    maxHeight: 'calc(100vh - 100px)', // Garante que o conteúdo se ajuste à tela sem quebrar
    overflowY: 'auto', // Permite rolagem caso o conteúdo seja maior que a altura disponível
  },
  header: {
    fontSize: '2.5em',
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: '20px',
  },
  subheader: {
    color: '#27ae60',
    fontSize: '1.8em',
    fontWeight: '600',
    marginBottom: '20px',
    textAlign: 'center',
  },
  form: {
    display: 'grid',
    gap: '20px',
    marginBottom: '40px',
  },
  label: {
    fontSize: '1.2em',
    color: '#333',
    marginBottom: '8px',
    fontWeight: 'bold',
  },
  input: {
    padding: '15px',
    border: '2px solid #ccc',
    borderRadius: '12px',
    fontSize: '1.1em',
    width: '100%',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
  },
  inputFocus: {
    borderColor: '#27ae60',
    boxShadow: '0 0 8px rgba(39, 174, 96, 0.4)',
  },
  button: {
    padding: '15px 30px',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1.3em',
    cursor: 'pointer',
    width: '100%',
    transition: 'background-color 0.3s ease, transform 0.2s ease',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  buttonHover: {
    backgroundColor: '#2ecc71',
    transform: 'scale(1.05)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '40px',
    fontSize: '1.1em',
  },
  thTd: {
    padding: '14px',
    border: '1px solid #ddd',
    textAlign: 'left',
  },
  th: {
    backgroundColor: '#ecf0f1',
    color: '#333',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  trEven: {
    backgroundColor: '#f9f9f9',
  },
  trHover: {
    backgroundColor: '#f1f1f1',
  },
};

function App() {
  // State para armazenar os dados do paciente e resultado do IMC
  const [pacientes, setPacientes] = useState([]);
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [endereco, setEndereco] = useState('');

  // Função para calcular o IMC
  const calcularIMC = (peso, altura) => {
    return (peso / (altura * altura)).toFixed(2);
  };

  // Função para classificar o IMC
  const classificarIMC = (imc) => {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 24.9) return 'Peso normal';
    if (imc < 29.9) return 'Sobrepeso';
    if (imc < 34.9) return 'Obesidade grau 1';
    if (imc < 39.9) return 'Obesidade grau 2';
    return 'Obesidade grau 3';
  };

  // Função para adicionar um paciente
  const adicionarPaciente = () => {
    const imc = calcularIMC(peso, altura);
    const classificacao = classificarIMC(imc);
    const novoPaciente = {
      nome,
      idade,
      peso,
      altura,
      telefone,
      email,
      endereco,
      imc,
      classificacao,
    };

    // Atualiza a lista de pacientes
    setPacientes([...pacientes, novoPaciente]);

    // Limpa os campos do formulário
    setNome('');
    setIdade('');
    setPeso('');
    setAltura('');
    setTelefone('');
    setEmail('');
    setEndereco('');
  };

  return (
    <div style={styles.body}>
      <div style={styles.app}>
        {/* Cabeçalho */}
        <h1 style={styles.header}>Cadastro de Pacientes</h1>

        {/* Formulário de Cadastro */}
        <form style={styles.form}>
          <label style={styles.label}>Nome:</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome completo"
            style={styles.input}
            required
          />

          <label style={styles.label}>Peso (kg):</label>
          <input
            type="number"
            step="0.1"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            placeholder="Ex: 70.5"
            style={styles.input}
            required
          />

          <label style={styles.label}>Altura (m):</label>
          <input
            type="number"
            step="0.01"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            placeholder="Ex: 1.75"
            style={styles.input}
            required
          />

          <label style={styles.label}>Idade:</label>
          <input
            type="number"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            placeholder="Ex: 30"
            style={styles.input}
            required
          />

          <label style={styles.label}>Telefone:</label>
          <input
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(XX) XXXXX-XXXX"
            style={styles.input}
          />

          <label style={styles.label}>E-mail:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemplo@email.com"
            style={styles.input}
          />

          <label style={styles.label}>Endereço:</label>
          <input
            type="text"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
            placeholder="Ex: Rua sem nome, 00"
            style={styles.input}
          />

          <button
            type="button"
            onClick={adicionarPaciente}
            style={styles.button}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#2ecc71')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#27ae60')}
          >
            Cadastrar Paciente
          </button>
        </form>

        {/* Tabela de Pacientes */}
        <h2 style={styles.subheader}>Lista de Pacientes Cadastrados</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.thTd}>Nome</th>
              <th style={styles.thTd}>Idade</th>
              <th style={styles.thTd}>IMC</th>
              <th style={styles.thTd}>Classificação</th>
            </tr>
          </thead>
          <tbody>
            {pacientes.map((paciente, index) => (
              <tr key={index} style={index % 2 === 0 ? styles.trEven : null}>
                <td style={styles.thTd}>{paciente.nome}</td>
                <td style={styles.thTd}>{paciente.idade}</td>
                <td style={styles.thTd}>{paciente.imc}</td>
                <td style={styles.thTd}>{paciente.classificacao}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
