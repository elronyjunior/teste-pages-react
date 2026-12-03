# Jogo da Velha

Jogo da velha (tic tac toe) para dois jogadores no navegador, com placar da sessão e destaque da linha vencedora.

**Prévia:** https://elronyjunior.github.io/teste-pages-react/

A prévia é atualizada pelo GitHub Actions a cada push. O projeto **não tem backend**: é um app estático que roda inteiramente no navegador.

## Funcionalidades

- Tabuleiro 3x3 com alternância entre X e O.
- Detecção de vitória (linha, coluna e diagonal) e de empate ("velha").
- Destaque das três casas da linha vencedora.
- Placar da sessão (vitórias de X, vitórias de O e empates).
- Botões **Nova partida** (alterna quem começa) e **Zerar placar**.

## Stack

- React 18
- Vite
- JavaScript (ESM, sem TypeScript)
- Vitest
- CSS puro

## Estrutura de pastas

```
.
├── index.html                    # HTML da raiz do Vite
├── vite.config.js                # Configuração do Vite e do Vitest
├── package.json
├── src/
│   ├── main.jsx                  # Ponto de entrada
│   ├── App.jsx                   # Composição das telas
│   ├── styles.css                # Estilos
│   ├── game/
│   │   ├── gameLogic.js          # Lógica pura do jogo
│   │   └── gameLogic.test.js     # Testes Vitest
│   ├── hooks/
│   │   └── useTicTacToe.js       # Estado da partida e do placar
│   └── components/
│       ├── Board.jsx             # Grade 3x3
│       ├── Scoreboard.jsx        # Placar
│       └── StatusBar.jsx         # Mensagens e botões
└── README.md
```

## Como instalar

```bash
npm install
```

## Como rodar

```bash
npm run dev
```

Abra o endereço exibido no terminal (normalmente http://localhost:5173).

## Testes

```bash
npm test
```

## Build

```bash
npm run build
npm run preview
```

O build é gerado em `dist/`. Não há `base` fixa no `vite.config.js`: o caminho correto para o GitHub Pages é informado no momento do build.

## Configuração

Não há variáveis de ambiente nem API: nada precisa ser configurado.

## Telas

Há uma única tela, com o título "Jogo da Velha", composta por:

- **Scoreboard**: placar de X, Empates e O, destacando o jogador da vez.
- **Board**: grade 3x3 de botões.
- **StatusBar**: mensagem de vez, vitória ou velha, e os botões Nova partida e Zerar placar.

## Nota

Este projeto foi gerado por IA (Fábrica de Software) a partir dos requisitos e deve ser revisado antes de ir para produção.
