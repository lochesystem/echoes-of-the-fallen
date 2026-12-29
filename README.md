# Echoes of the Fallen · 0.1.4

**Projeto em pausa desde 29 de dezembro de 2026.** [Retrospectiva, decisões e guia para evitar retrabalho](RETROSPECTIVA.md)

[**Jogar no navegador**](https://lochesystem.github.io/echoes-of-the-fallen/)
[Oficina de golpes · examinar poses e exportar PNG](https://lochesystem.github.io/echoes-of-the-fallen/golpes.html?v=014)

![Kael observa a torre](assets/Titulo.png)

Kael desperta no Santuário das Raízes. Atravesse o selo luminoso ao norte, limpe as salas e escolha uma relíquia por encontro. Na ponte, procure um brilho na lateral esquerda. As fontes recuperam vida uma vez por expedição.

## Comandos

| Ação | Teclado e mouse | Controle padrão |
|---|---|---|
| Escolher e confirmar | Setas e Enter | Direcional e A |
| Mover | WASD | Analógico esquerdo ou direcional |
| Mirar | Mouse | Analógico direito |
| Atacar | J ou clique esquerdo | X ou RB |
| Esquivar | Espaço | A |
| Especial | K ou clique direito | Y |
| Interagir e retornar pelo selo sul | E | B |
| Mapa | Tab | LB |
| Pausa | Esc | Start |

Segure o ataque por pelo menos 0,45 s e solte para desferir o golpe carregado. J e K usam assistência de mira. As barras vermelha, ciano e dourada representam vida, recarga do especial e recarga de esquiva.

No celular, use paisagem. Arraste à esquerda e toque nos botões à direita. Se o navegador bloquear o som ao usar o controle, toque na tela. A tela cheia e a orientação dependem do navegador.

## Arsenal

| Arma | Desbloqueio permanente | Especial |
|---|---|---|
| Lâmina do Exílio | Inicial | Cortes sucessivos |
| Arco das Profundezas | 30 abates acumulados | Chuva de flechas |
| Martelo do Guardião | Guardião de Coral | Ondas de choque |
| Adagas Gêmeas | Orynn | Passo espectral |

Abates, vitórias, desbloqueios e preferências ficam em localStorage na chave echoes01. As relíquias duram uma expedição. Recarregar a página encerra a expedição em andamento.

![Galeria dos Vigias](assets/Galeria.png)
![Orynn](assets/Orynn.png)

## Desenvolvimento

Execute `python -m http.server 8000` nesta pasta e abra [localhost](http://localhost:8000/). Não há compilação. O Pages serve a raiz de main. O Canvas usa coordenadas de 480 × 270 com saída de 960 × 540 e simulação a 120 Hz.

- world.js gerencia salas, combate, salvamento e áudio.
- controls.js trata teclado, toque, mouse e Gamepad API.
- render.js desenha cenas, menus e HUD.
- techniques.js controla a sequência de golpes dos especiais.
- gait.js e sprites.js constroem os quadros de Kael em resolução nativa. beasts.js desenha os seis inimigos. [Bestiario.png](assets/Bestiario.png) mostra oito poses de cada um em células de 144 × 112. Cada criatura tem 32 quadros de movimento e 32 para preparar, atacar e recuperar.
- [Passos.png](assets/Passos.png) traz as 32 poses por sentido usadas na partida. gait.js controla o avanço por distância percorrida.
- [Efeitos.png](assets/Efeitos.png) é o catálogo de efeitos de combatPixels.js. Os cortes e o arco originais foram substituídos em jogo por duel.js. A ordem é corte, giro, arco, abalo, adagas, flecha e impactos das quatro armas.
- [Kael.png](assets/Kael.png) contém 8 colunas e 4 linhas de 192 × 256 com pivô (96, 240). A ordem é baixo, costas, direita e respiração. A esquerda usa espelhamento.
- [Acoes.png](assets/Acoes.png) mostra oito poses selecionadas para cada sequência, incluindo os três cortes, carregado, especial, esquiva e queda. A arma faz parte da pose. O rastro é separado.

![Ciclos de Kael em câmera lenta](assets/Kael.gif)

## Verificação e limites

Testes em Chromium com entradas simuladas cobriram as quatro armas até a vitória, cripta, derrota, pausa, mapa, toque simultâneo, seleção e desconexão de controle. A simulação da campanha escolhe cada arma diretamente para isolar os testes. Ainda falta medir o desempenho e validar o mapeamento em aparelhos físicos.

A rota principal tem 11 salas e uma cripta opcional. Cinco cenários ilustrados são reutilizados com variações no posicionamento de pilares, nas ondas e nas recompensas. A geração de conexões é limitada. O combate combina poses de pixel art com efeitos em Canvas. Alguns inimigos compartilham poses e efeitos de morte.

Twin Tails Studio · Produção assistida por ChatGPT, com arte de cenário gerada e música instrumental original.
