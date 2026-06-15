# Projeto Acadêmico: Termo+ Temático

## 1. Título do projeto

**Termo+ Temático: jogo web de adivinhação de palavras com categorias personalizadas**

## 2. Introdução

O Termo+ Temático é um jogo digital inspirado em jogos de adivinhação de palavras, como Termo e Wordle. A proposta consiste em criar uma aplicação web simples, interativa e responsiva, na qual o jogador escolhe um tema e tenta descobrir uma palavra secreta sorteada pelo sistema.

Diferente do modelo tradicional, que normalmente utiliza uma palavra fixa por dia, o Termo+ Temático permite que o usuário escolha mais de 20 categorias específicas, como esportes, futebol, tecnologia, programação, animais, filmes, séries, jogos, países, cidades brasileiras, Paysandu e cultura paraense. O projeto também possui a opção “Todos os temas”, que seleciona automaticamente uma categoria aleatória para o jogador. Dessa forma, o jogo se torna mais personalizado e pode ser usado tanto para entretenimento quanto para fins educativos.

## 3. Problema

Jogos de palavras costumam ser divertidos, mas muitos possuem pouca personalização. O jogador geralmente não pode escolher o tema da palavra, o tamanho do desafio ou a quantidade de tentativas. Além disso, muitos jogos dependem de internet, conta de usuário ou banco de dados externo.

O problema abordado por este projeto é: **como criar um jogo de palavras simples, acessível, personalizável e executável no navegador, sem depender de backend ou banco de dados?**

## 4. Objetivo geral

Desenvolver um jogo web de adivinhação de palavras, utilizando HTML, CSS e JavaScript, com escolha de temas, feedback visual por cores e possibilidade de instalação em dispositivos móveis por meio de PWA.

## 5. Objetivos específicos

- Criar uma interface simples, moderna e responsiva.
- Permitir que o jogador escolha entre mais de 20 temas de partida.
- Permitir a escolha do tamanho da palavra, entre 4 e 8 letras.
- Sortear uma palavra secreta a partir de um banco local com 575 palavras.
- Implementar a lógica de comparação entre tentativa e palavra secreta.
- Exibir feedback visual usando cores.
- Registrar estatísticas do jogador no navegador.
- Criar suporte a modo claro e escuro.
- Permitir que o site seja instalado no celular como PWA.
- Permitir funcionamento offline após o primeiro acesso.
- Oferecer uma opção “Todos os temas” para sortear automaticamente uma categoria aleatória.

## 6. Justificativa

O projeto é relevante porque reúne conceitos fundamentais de desenvolvimento web, como estruturação HTML, estilização CSS, manipulação do DOM com JavaScript, validação de entrada, lógica de programação, responsividade e armazenamento local.

Além disso, o projeto permite trabalhar com conceitos atuais de desenvolvimento, como Progressive Web App, service worker e instalação de aplicações web em dispositivos móveis. Mesmo sendo simples, a aplicação demonstra a construção de um produto digital completo, com interface, regras de negócio, armazenamento de dados e experiência adaptada para celular.

## 7. Público-alvo

O público-alvo do Termo+ Temático é formado por estudantes, jogadores casuais e pessoas interessadas em jogos de palavras. A aplicação também pode ser adaptada para fins educacionais, como revisão de conteúdos escolares ou termos técnicos de uma disciplina.

## 8. Tecnologias utilizadas

- **HTML5:** estrutura das telas e elementos do jogo.
- **CSS3:** layout, responsividade, animações simples e tema claro/escuro.
- **JavaScript:** lógica do jogo, sorteio de palavras, comparação de letras e manipulação da interface.
- **LocalStorage:** armazenamento das estatísticas do jogador.
- **PWA:** possibilidade de instalação do site como aplicativo.
- **Service Worker:** cache dos arquivos para funcionamento offline.

## 9. Funcionalidades implementadas

### 9.1 Escolha de tema

O jogador pode selecionar uma categoria antes de começar a partida. Cada tema possui uma lista própria de palavras e dicas. Nesta versão, o projeto possui 23 temas e 575 palavras no total. Para cada tema, existem pelo menos 5 palavras de 4 letras, 5 palavras de 5 letras, 5 palavras de 6 letras, 5 palavras de 7 letras e 5 palavras de 8 letras.

Temas disponíveis:

- Todos os temas — escolher aleatório
- Esportes
- Futebol
- Times brasileiros
- Paysandu
- Tecnologia
- Programação
- Internet e redes
- Animais
- Comidas
- Cultura paraense
- Países
- Cidades do Brasil
- Filmes
- Séries
- Música
- Jogos
- Escola
- Matemática
- História
- Geografia
- Natureza
- Profissões
- NBA e basquete

### 9.2 Escolha do tamanho da palavra

O sistema identifica automaticamente os tamanhos de palavras disponíveis no tema selecionado. Assim, o jogador só pode escolher tamanhos que possuem palavras cadastradas.

### 9.3 Sorteio da palavra secreta

Após o início da partida, o sistema sorteia uma palavra aleatória do tema escolhido e do tamanho selecionado.

### 9.4 Sistema de tentativas

O jogador pode escolher entre 4 e 10 tentativas. A cada tentativa, o sistema compara a palavra digitada com a palavra secreta.

### 9.5 Feedback por cores

O feedback visual segue a lógica dos jogos de palavras:

- **Verde:** a letra está correta e na posição correta.
- **Amarelo:** a letra existe na palavra, mas está em outra posição.
- **Cinza:** a letra não existe na palavra secreta.

### 9.6 Dica

O jogador pode solicitar uma dica relacionada à palavra secreta. Essa dica ajuda no desafio sem revelar diretamente a resposta.

### 9.7 Estatísticas

O jogo salva no navegador:

- Total de partidas jogadas.
- Total de vitórias.
- Sequência atual de vitórias.
- Melhor sequência de vitórias.

### 9.8 Modo claro e escuro

O usuário pode alternar entre tema claro e tema escuro. A preferência é salva localmente no navegador.

### 9.9 PWA

A aplicação possui arquivo `manifest.json` e `service-worker.js`, permitindo que o site seja instalado como aplicativo no celular e funcione offline após o primeiro carregamento.

## 10. Regras do jogo

1. O jogador escolhe um tema ou seleciona “Todos os temas” para sortear uma categoria aleatória.
2. O jogador escolhe o tamanho da palavra.
3. O jogador escolhe a quantidade de tentativas.
4. O sistema sorteia uma palavra secreta.
5. O jogador digita uma tentativa.
6. A tentativa deve ter o mesmo tamanho da palavra secreta.
7. O sistema compara as letras digitadas.
8. O sistema exibe o resultado usando cores.
9. O jogador vence se acertar a palavra.
10. O jogador perde se acabarem as tentativas.

## 11. Estrutura do projeto

```text
termo-plus-tematico/
├── index.html
├── style.css
├── data.js
├── app.js
├── manifest.json
├── service-worker.js
├── assets/
│   ├── icon-192.png
│   └── icon-512.png
└── docs/
    └── projeto-academico.md
```

## 12. Arquitetura da aplicação

A aplicação foi organizada em arquivos separados para facilitar a manutenção:

- `index.html`: contém a estrutura da página.
- `style.css`: contém o design e a responsividade.
- `data.js`: contém os temas, palavras e dicas.
- `app.js`: contém a lógica do jogo.
- `manifest.json`: configura a instalação como PWA.
- `service-worker.js`: gerencia o cache offline.

## 13. Lógica de comparação das letras

A comparação é feita em duas etapas:

1. Primeiro, o sistema identifica as letras corretas na posição correta.
2. Depois, verifica se as demais letras existem em outra posição da palavra.

Esse processo evita erro em palavras que possuem letras repetidas, pois a mesma letra da palavra secreta não deve ser contada mais de uma vez.

## 14. Resultados esperados

Espera-se que o jogador consiga acessar o jogo pelo navegador, escolher um tema, jogar normalmente, visualizar as cores de feedback, receber mensagens de vitória ou derrota e instalar o jogo no celular como aplicativo.

## 15. Possíveis melhorias futuras

- Permitir cadastro de temas personalizados pelo próprio jogador.
- Criar ranking local ou online.
- Implementar modo multiplayer.
- Adicionar compartilhamento de resultado.
- Criar animações para as letras.
- Adicionar sons e efeitos visuais.
- Publicar o projeto em uma plataforma como GitHub Pages, Netlify ou Vercel.

## 16. Conclusão

O Termo+ Temático demonstra como tecnologias simples da web podem ser utilizadas para criar uma aplicação funcional, interativa e adaptada para dispositivos móveis. O projeto trabalha conceitos importantes de desenvolvimento front-end, lógica de programação, armazenamento local e PWA.

A aplicação atinge o objetivo de oferecer um jogo simples, personalizável e acessível, sem necessidade de inteligência artificial, backend ou banco de dados externo.
