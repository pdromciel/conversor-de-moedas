# Conversor de Moedas 🌍💰

Um **conversor de moedas simples e intuitivo** feito com **HTML, CSS e JavaScript**, que utiliza a API gratuita exchangerate.host para obter **cotações atualizadas em tempo real**.

## Funcionalidades

- Conversão entre **Real (BRL)**, **Dólar (USD)** e **Euro (EUR)**
- Cotação em tempo real via API
- Interface simples e responsiva
- Feedback de erro caso o valor digitado seja inválido ou a API não responda

## Tecnologias Utilizadas

- **HTML** – Estrutura da página
- **CSS** – Estilização e layout responsivo
- **JavaScript** – Lógica da conversão e consumo da API (`fetch`)

## Como Usar

1. Abra o arquivo `index.html` no seu navegador
2. Digite o valor que deseja converter
3. Selecione a **moeda de origem** e a **moeda de destino**
4. Clique no botão **Converter**
5. O resultado aparecerá abaixo do botão

## API Utilizada

Este projeto utiliza a **exchangerate.host API**, que é:
- ✅ **Gratuita** (não requer chave de API)
- ✅ **Confiável** (dados atualizados regularmente)
- ✅ **Fácil de usar** (simples requisição HTTP)

## Estrutura do Projeto

```
projeto-conversor/
│
├── index.html          # Página principal
├── style.css           # Estilos da aplicação
├── script.js           # Lógica JavaScript
└── README.md           # Este arquivo
```

## Observações

- É necessário ter **conexão com a internet** para obter a cotação atual
- Caso a API esteja indisponível, o conversor exibirá uma mensagem de erro

## Como Executar Localmente

1. Clone ou baixe o projeto
2. Abra o arquivo `index.html` diretamente no navegador
3. Ou use um servidor local (opcional):
   ```bash
   # Com Python
   python -m http.server 8000
   
   # Com Node.js (http-server)
   npx http-server
   ```

## Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.
