import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [operador, setOperador] = useState(null);
  const [primeiroValor, setPrimeiroValor] = useState(null);
  const [resetar, setResetar] = useState(false);

  const pressNumero = (num) => {
    if (resetar) {
      setDisplay(String(num));
      setResetar(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const pressOperador = (op) => {
    setPrimeiroValor(parseFloat(display));
    setOperador(op);
    setResetar(true);
  };

  const pressIgual = () => {
    if (!operador || primeiroValor === null) return;
    const segundo = parseFloat(display);
    let resultado;
    if (operador === '+') resultado = primeiroValor + segundo;
    if (operador === '-') resultado = primeiroValor - segundo;
    if (operador === '*') resultado = primeiroValor * segundo;
    if (operador === '/') resultado = segundo !== 0 ? primeiroValor / segundo : 'Erro';
    setDisplay(String(resultado));
    setOperador(null);
    setPrimeiroValor(null);
    setResetar(true);
  };

  const pressLimpar = () => {
    setDisplay('0');
    setOperador(null);
    setPrimeiroValor(null);
    setResetar(false);
  };

  const botoes = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['C', '0', '=', '+'],
  ];

  const corBotao = (label) => {
    if (label === '=') return styles.botaoIgual;
    if (label === 'C') return styles.botaoLimpar;
    if (['+', '-', '*', '/'].includes(label)) return styles.botaoOperador;
    return styles.botaoNumero;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayTexto} numberOfLines={1} adjustsFontSizeToFit>
          {display}
        </Text>
      </View>

      {botoes.map((linha, i) => (
        <View key={i} style={styles.linha}>
          {linha.map((btn) => (
            <TouchableOpacity
              key={btn}
              style={[styles.botao, corBotao(btn)]}
              onPress={() => {
                if (btn === 'C') pressLimpar();
                else if (btn === '=') pressIgual();
                else if (['+', '-', '*', '/'].includes(btn)) pressOperador(btn);
                else pressNumero(btn);
              }}
            >
              <Text style={styles.botaoTexto}>{btn}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c1c1e',
    justifyContent: 'flex-end',
    padding: 16,
  },
  display: {
    alignItems: 'flex-end',
    paddingVertical: 24,
    paddingHorizontal: 8,
  },
  displayTexto: {
    color: '#fff',
    fontSize: 64,
    fontWeight: '200',
  },
  linha: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  botao: {
    flex: 1,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoTexto: {
    fontSize: 30,
    fontWeight: '400',
    color: '#fff',
  },
  botaoNumero: {
    backgroundColor: '#333333',
  },
  botaoOperador: {
    backgroundColor: '#ff9f0a',
  },
  botaoIgual: {
    backgroundColor: '#ff9f0a',
  },
  botaoLimpar: {
    backgroundColor: '#636366',
  },
});
