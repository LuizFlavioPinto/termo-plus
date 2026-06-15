# Termo+ Temático

Projeto de jogo web inspirado no Termo/Wordle, desenvolvido com **HTML, CSS e JavaScript puro**. O jogador escolhe um tema, seleciona o tamanho da palavra e tenta descobrir a palavra secreta por meio de dicas visuais.

## Funcionalidades

- Escolha de mais de 20 temas.
- Escolha do tamanho da palavra.
- Escolha da quantidade de tentativas, de 4 a 10.
- Sistema de cores semelhante ao Termo.
- Dicas por palavra.
- Opção “Todos os temas” para sortear uma categoria aleatória.
- Banco local com 23 temas e 575 palavras.
- Estatísticas salvas no navegador com `localStorage`.
- Tema claro/escuro.
- Layout responsivo para computador e celular.
- PWA: pode ser instalado no celular como aplicativo.
- Funcionamento offline após o primeiro acesso.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- PWA
- Service Worker
- LocalStorage

## Como executar no computador

### Opção 1: abrir diretamente

Abra o arquivo `index.html` no navegador.

> Observação: o jogo funciona ao abrir direto. A instalação como PWA e o service worker funcionam melhor depois que o projeto estiver publicado na Vercel, pois o navegador exige HTTPS para liberar todos os recursos de aplicativo.


## Como publicar na Vercel

Este projeto é estático, então não precisa de backend, banco de dados ou comando de build.

### Opção recomendada: GitHub + Vercel

1. Crie um repositório no GitHub.
2. Envie todos os arquivos da pasta `termo-plus-tematico` para a raiz do repositório.
3. Entre na Vercel e clique em **Add New Project**.
4. Importe o repositório do GitHub.
5. Nas configurações do projeto, deixe assim:

```text
Framework Preset: Other
Build Command: vazio
Output Directory: .
Install Command: vazio
```

6. Clique em **Deploy**.
7. Depois do deploy, acesse o link gerado pela Vercel e teste o jogo no navegador e no celular.

### Observação importante

O arquivo `index.html` precisa estar na raiz do projeto enviado para a Vercel. Se você enviar uma pasta contendo outra pasta dentro, a Vercel pode não encontrar o site.

Exemplo correto:

```text
meu-repositorio/
├── index.html
├── style.css
├── data.js
├── app.js
├── manifest.json
├── service-worker.js
├── vercel.json
├── assets/
└── docs/
```

Exemplo que pode dar problema:

```text
meu-repositorio/
└── termo-plus-tematico/
    ├── index.html
    ├── style.css
    └── ...
```

Nesse segundo caso, defina a pasta `termo-plus-tematico` como **Root Directory** na Vercel.

## Como instalar no celular

1. Coloque o projeto em um servidor web ou abra por um link hospedado.
2. Acesse pelo navegador do celular.
3. No Chrome/Android, toque em "Adicionar à tela inicial" ou no botão "Instalar app".
4. No iPhone, toque em compartilhar e depois "Adicionar à Tela de Início".

## Como alterar os temas e palavras

Edite o arquivo `data.js`.

Exemplo:

```javascript
const WORD_BANK = {
  esportes: {
    name: "Esportes",
    description: "Palavras relacionadas ao esporte.",
    wordsByLength: {
      4: ["BOLA", "NADO", "TACO", "LUTA", "RING"],
      5: ["TENIS", "CLUBE", "CAMPO", "PISTA", "SALTO"]
    }
  }
};
```

Regras para as palavras:

- Use letras sem acento.
- Evite espaços e símbolos.
- Mantenha pelo menos 5 palavras por tamanho dentro de cada tema. Nesta versão, cada tema possui palavras de 4, 5, 6, 7 e 8 letras.

## Estrutura de arquivos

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

## Regras do jogo

- O jogador escolhe um tema ou a opção “Todos os temas”.
- O sistema sorteia uma palavra do tema escolhido ou de uma categoria aleatória.
- O jogador tenta adivinhar a palavra.
- Verde indica letra correta na posição correta.
- Amarelo indica letra existente em outra posição.
- Cinza indica letra inexistente.
- O jogador vence ao acertar a palavra antes de acabar o número de tentativas.

## Possíveis melhorias futuras

- Ranking de jogadores.
- Modo multiplayer.
- Cadastro de temas personalizados.
- Compartilhamento do resultado.
- Banco de dados para salvar partidas.


## Correção do PWA na Vercel

Esta versão usa `start_url: "/"` e `scope: "/"` no `manifest.json`. Isso evita que o aplicativo instalado tente abrir diretamente `/index.html`, o que pode causar erro em alguns celulares ou quando o cache antigo do PWA fica preso.

Depois de subir esta versão para o GitHub e fazer o deploy na Vercel, apague o app antigo instalado no celular e instale novamente pelo navegador.
