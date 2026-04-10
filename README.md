# 𓂀 Calculadora Hieroglífica 𓂀

> App calculadora em React Native / Expo com tema de hieróglifos egípcios.

---

## 📸 Funcionalidades

- ✅ Operações básicas: `+`, `-`, `*`, `/`
- ✅ Suporte a decimais
- ✅ Histórico das últimas operações
- ✅ Backspace (apagar último dígito)
- ✅ Display duplo: hieróglifos + números latinos
- ✅ Indicador do operador ativo
- ✅ Tema egípcio com ornamentos decorativos

---

## 🛠️ Tecnologias

| Tecnologia | Versão |
|---|---|
| React Native | 0.74 |
| Expo | ~51 |
| React Native Paper | ^5.12 |

---

## 🚀 Como Rodar

### 1. Pré-requisitos

- Node.js instalado (versão 18+)
- Git Bash ou terminal VS Code

### 2. Clonar o repositório

```bash
git clone https://github.com/SEU_USUARIO/calculator-hieroglifo.git
cd calculator-hieroglifo
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Instalar React Native Paper

```bash
npm install react-native-paper react-native-safe-area-context
```

### 5. Rodar o projeto

```bash
npx expo start
```

Após iniciar, escolha:
- `a` → Android (emulador ou dispositivo físico)
- `i` → iOS (somente Mac)
- `w` → Web (navegador)
- Escanear o QR Code com o app **Expo Go** no celular

---

## 📂 Estrutura de Arquivos

```
calculator-hieroglifo/
├── App.js                   # Ponto de entrada
├── src/
│   └── CalculatorScreen.js  # Tela principal com lógica e UI
├── app.json                 # Configurações do Expo
├── babel.config.js          # Config do Babel
├── package.json             # Dependências
└── README.md
```

---

## 🧮 Lógica da Calculadora

A calculadora usa `useState` do React para gerenciar:

| Estado | Descrição |
|---|---|
| `display` | Valor atual mostrado no display |
| `expression` | Expressão completa (ex: `5 + 3 =`) |
| `operator` | Operador selecionado (`+`, `-`, `*`, `/`) |
| `firstValue` | Primeiro operando guardado |
| `shouldReset` | Flag para resetar display no próximo número |
| `history` | Array com histórico de operações |

---

## 𓆣 Mapeamento de Hieróglifos

| Número | Hieróglifo |
|---|---|
| 0 | 𓏺 |
| 1 | 𓏻 |
| 2 | 𓏼 |
| 3 | 𓏽 |
| 4 | 𓏾 |
| 5 | 𓏿 |
| 6 | 𓐀 |
| 7 | 𓐁 |
| 8 | 𓐂 |
| 9 | 𓐃 |

| Operação | Hieróglifo |
|---|---|
| + (adição) | 𓂧 |
| - (subtração) | 𓆇 |
| × (multiplicação) | 𓇳 |
| ÷ (divisão) | 𓄿 |
| = (resultado) | 𓂀 (Olho de Hórus) |
| C (limpar) | 𓉔 |

---

## 📚 Referências

- [Documentação Expo](https://docs.expo.dev)
- [React Native Paper](https://reactnativepaper.com/)
- [React Native Docs](https://reactnative.dev/docs/getting-started)

---

*Desenvolvido como exercício acadêmico — Disciplina de Desenvolvimento Mobile*
