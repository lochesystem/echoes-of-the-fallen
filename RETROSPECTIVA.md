# Echoes of the Fallen · Onde paramos e o que aprendemos

**Projeto em pausa desde 29 de dezembro de 2026.** A 0.1.4 é o ponto de retorno escolhido. A versão foi considerada um bom ponto para encerrar esta rodada. Não há próxima atualização agendada.

[Jogar](https://lochesystem.github.io/echoes-of-the-fallen/?v=014) · [Oficina de golpes](https://lochesystem.github.io/echoes-of-the-fallen/golpes.html?v=014) · [Código exato da 0.1.4](https://github.com/lochesystem/echoes-of-the-fallen/tree/47ab77d69c0aab6241c92d088928993bdc450f29) · [Comandos e desbloqueios](README.md) · [Histórico](CHANGELOG.md)

**A lição mais útil para outro jogo** é colocar uma única ação sob três olhares antes de multiplicá-la pelo arsenal. Ver a pose parada, o movimento sem efeitos e o golpe dentro de uma sala cheia. O Kael passou no primeiro exame bem antes de passar nos outros dois.

## De onde partimos

O desafio inicial era entregar em uma hora um dungeon crawler 2D visto de cima, com um herói, armas iniciais desbloqueáveis, suporte a controle como o GameSir e uma versão jogável no GitHub Pages. Uma hora era a meta do experimento inicial. O acabamento descrito aqui veio de várias rodadas de revisão.

As referências tinham funções diferentes. Misturá-las custou tempo.

| Referência | O que observar | Como conferir |
|---|---|---|
| Imagem do santuário | Profundidade das ruínas, vegetação escura, luz verde, espaço livre em torno do herói | Em tamanho de jogo, localizar Kael, o perigo e a saída num relance |
| Junco | Ritmo da passada, troca de direção e resposta do comando | Andar em diagonal, inverter, soltar o analógico e encostar numa parede |
| Tiny Relics | Personalidade de cada arma, preparação dos elites e chefes, ambiente vivo, impacto localizado | Ver uma luta com vários inimigos e identificar a origem de cada golpe |
| GIF do guerreiro com espada e escudo | Baixa resolução, poucas cores, base aberta, giro do tronco, guarda baixa, arco turquesa simples | Igualar a altura na guarda e comparar preparação, contato e recuperação sem alterar a escala entre poses |

Junco foi uma referência pedida para a movimentação. A comparação técnica documentada aqui é com o código de Tiny Relics e com os quadros do GIF. O GIF original não está no repositório.

## Como chegamos à 0.1.4

### 0.1.0 · Fechar uma expedição

Kael, quatro armas, dez relíquias, quatro tipos de inimigos comuns e dois chefes formaram a primeira campanha. O jogador escolhe o equipamento inicial do mesmo herói. A primeira entrega incluiu teclado, toque, controle, áudio e publicação. Foi preciso corrigir a colisão na ponte, o alinhamento das poses e a liberação do ataque após a introdução de Orynn.

O jogo já podia ser concluído. Ainda era difícil entender a passada e distinguir os golpes. A vitória do teste automático comprovava o caminho pela campanha. Para avaliar a animação, faltava assistir a uma luta.

### 0.1.1 · Separar caminhada, mira e efeitos

A caminhada passou a avançar pela distância realmente percorrida. O repouso preservou a direção, e a mira deixou de escolher sozinha o sentido da passada. Vieram ciclos de 16 quadros, efeitos por arma e eventos de contato. O carregamento dos scripts ganhou identificação da versão para quem já tinha visitado o Pages.

A revisão seguinte expôs um problema de cadência. O personagem parecia correr mesmo andando. Em velocidade máxima, cada ciclo consumia só 25,6 pixels de chão.

### 0.1.2 · Acertar a cadência e errar a direção de arte

A passada ficou mais lenta e os inimigos ganharam mais tempo de preparação. A primeira revisão do Kael preservou o cabelo claro e o cachecol vermelho. Os inimigos receberam sprites mais detalhados. A leitura do pedido de qualidade levou a um acabamento que se afastou do guerreiro simples do GIF.

A sugestão de 32 a 64 quadros veio condicionada ao aumento de definição. A preferência por pixel art de baixa resolução já estava clara. Teria sido mais barato comparar uma pose de perfil do Kael e um inimigo na mesma sala antes de produzir todo o bestiário.

[Ver o bestiário detalhado da 0.1.2](https://github.com/lochesystem/echoes-of-the-fallen/blob/072301549817a295d3fa72fafc2a1f4673d25c2b/assets/Bestiario.png) · [Ver o bestiário da pausa](assets/Bestiario.png)

### 0.1.3 · Gostamos do herói. O combate ainda parecia bagunçado.

O cabelo escuro preso, os tons de couro, a lâmina baixa e a borda turquesa do escudo aproximaram a guarda da referência. Os seis inimigos voltaram a usar massas de cor mais simples. A caminhada ganhou 32 quadros mantendo o tempo do ciclo.

A comparação lado a lado foi a virada. Parado, Kael lembrava o guerreiro. Durante o ataque, as pernas mal sustentavam a mudança de peso, o tronco ficava ereto, o escudo sumia e a espada parecia crescer. A pose de caminhada e a arma usada no ataque vinham de desenhos diferentes. O corpo seguia 32 quadros, a arma seguia 12 posições em torno do tronco. O primeiro dano da espada já ocorria a 18% da animação, ainda na preparação visual. Brilho, partículas e os golpes extras dificultavam enxergar o erro.

A frustração foi a sensação de ir de um extremo ao outro. Um personagem que agradava em repouso podia perder a identidade no primeiro golpe. Tiny Relics parecia um resultado difícil de repetir. As estimativas em porcentagem feitas durante a comparação eram impressões subjetivas. A evidência útil foi apontar, no mesmo instante do golpe, onde estavam a mão, o escudo, os pés e o alvo.

[Rever as poses da 0.1.3](https://github.com/lochesystem/echoes-of-the-fallen/blob/9bfecdefff16ca83bf9404ff0d9df92cf2d1e5f5/assets/Acoes.png) · [Rever as poses da 0.1.4](assets/Acoes.png)

### 0.1.4 · Dar ao golpe uma sequência legível

- **Corpo e arma.** Posições de pés, tronco, punho, mão de apoio e escudo definem a ação. A lâmina acompanha o punho. A perna da frente sustenta o golpe e o calcanhar de trás acompanha o giro. O rastro pode ser desligado separadamente.
- **Tempo e controle.** O avanço passou a acontecer ao longo da preparação. O deslocamento por comando durante ataques corpo a corpo caiu para 52% da velocidade normal. A esquiva cancela o contato pendente e a sequência especial. Esses ajustes mudam a sensação de controle e merecem atenção em qualquer revisão.
- **Leitura da luta.** Os golpes espectrais extras passaram a ocorrer sobre os alvos sem reiniciar a pose do herói. Menos partículas, menos tremor e transparência de inimigos altos quando encobrem Kael ajudam a acompanhar o contato.
- **Mundo.** Água, folhas e luzes foram colocadas em pontos específicos das salas. Inimigos e chefes receberam ajustes de armadura e silhueta. O centro da arena ficou com menos distrações.
- **Revisão.** A Oficina de golpes permite escolher ação, arma e direção, pausar, ir ao contato, alternar o rastro e exportar a sequência em PNG. Ela nasceu depois do retrabalho. Num novo projeto, vale construí-la junto com o primeiro golpe.

O objetivo desta etapa foi recuperar a leitura do combate mantendo o Kael que já agradava. A pausa registra satisfação com o resultado atual. Ainda há diferenças de acabamento em relação a Tiny Relics.

## O que vale reaproveitar de Tiny Relics

A revisão do código tornou algumas decisões reproduzíveis. Os nomes abaixo pertencem ao projeto de referência. Echoes funciona sem importar esses arquivos.

| Onde olhamos em Tiny Relics | Decisão observada | Onde procurar em Echoes |
|---|---|---|
| `bowArt.ts` | A empunhadura serve de origem para o arco | [duel.js](duel.js), em `duelCel` |
| `contactArt.ts` | Impactos separados por arma, evolução, fusão e material | [combatPixels.js](combatPixels.js) e [techniques.js](techniques.js). Echoes não implementa aquele sistema de fusões |
| `boar.ts`, `creatures.ts`, `bossArt.ts` | Silhuetas e poses próprias ajudam a antecipar um ataque | [beasts.js](beasts.js) e os estados dos inimigos em [world.js](world.js) |
| `bossStage.ts`, `bossFx.ts` | Destaque do chefe e efeitos em camadas, preservando a leitura do piso | [render.js](render.js), em `danger`, `creature` e `scene` |
| `dungeon.ts`, `draw.ts` | Cenário preparado com pontos próprios para elementos vivos | [ambience.js](ambience.js) e os cinco cenários jogáveis |

## Valores que protegem o resultado

### Caminhada

A 105 px/s em linha reta, sem colisão ou ataque, a duração é a distância de um ciclo dividida pela velocidade.

| Versão | Quadros | Distância por quadro | Distância por ciclo | Tempo por ciclo |
|---|---:|---:|---:|---:|
| 0.1.1 | 16 | 1,6 px | 25,6 px | 0,24 s |
| 0.1.2 | 16 | 3,65 px | 58,4 px | 0,56 s |
| 0.1.3 e 0.1.4 | 32 | 1,825 px | 58,4 px | 0,56 s |

Ao mudar o número de quadros em [gait.js](gait.js), preservar a distância do ciclo e conferir os dois apoios e os sons. A animação deve parar ao empurrar uma parede sem deslocamento. O GIF de caminhada do README está em câmera lenta.

A folha de intercâmbio [Kael.png](assets/Kael.png) continua transparente, com 1536 × 1024 px, 8 × 4 células de 192 × 256 px, pivô em (96, 240) e 16 px livres abaixo do apoio. As linhas são baixo, costas, direita e respiração. A esquerda é espelhada. [Passos.png](assets/Passos.png) reúne os 32 quadros por sentido usados no ciclo completo. A folha resumida e a animação em jogo têm finalidades diferentes.

### Ataques

A Oficina conta de 1 a 32. O código começa em zero. Os tempos abaixo são do ataque comum sem bônus, medidos na linha do tempo da animação. A simulação aplica o evento no primeiro passo de 1/120 s que cruza o ponto indicado.

| Arma | Duração base | Quadro na Oficina | Índice no código | Evento |
|---|---:|---:|---:|---|
| Espada | 0,42 s | 13 | 12 | Corte frontal ou giro no terceiro golpe |
| Arco | 0,46 s | 15 | 14 | Saída da flecha. O dano depende da colisão posterior |
| Martelo | 0,65 s | 17 | 16 | Batida e efeito no chão |
| Adagas | 0,32 s | 13 | 12 | Contato curto |

Conferir `contactFrame` em [duel.js](duel.js) junto com `strike`, `contact` e `update` em [world.js](world.js). O carregado parte de uma pose adiantada, o especial tem duração própria e a relíquia Ímpeto altera a cadência. A arma visível tem comprimento próprio. O alcance do dano também inclui a área do golpe. A ponta da lâmina não define sozinha a colisão.

Os 32 quadros são compostos por código a partir de matrizes de pixels, poses-chave e trajetórias intermediárias. Há compartilhamento de poses, sobretudo no arco e no martelo. A Oficina exporta uma linha de 32 células de 96 × 96 px sem rastro. As folhas são material de revisão e edição. Alterar apenas o PNG não muda os sprites construídos pelo jogo.

## Como evitar o mesmo retrabalho

| Sinal precoce | Verificação de baixo custo | Antes de ampliar o trabalho |
|---|---|---|
| Mais detalhe começa a mudar a linguagem visual | Pôr herói e inimigo sobre o piso real, em escala nativa e ampliada | Fixar altura, paleta, tamanho do pixel e contraste da dupla |
| O herói corre no lugar ou desliza | Medir uma passada completa, meia inclinação do analógico e uma colisão | Corrigir distância por ciclo e apoio dos pés antes de adicionar quadros |
| Uma pose isolada convence, mas a sequência estranha | Marcar a linha do chão e alternar guarda, preparo, contato e retorno | Procurar braço elástico, tronco rígido, mudança de volume, mão solta e escudo perdido |
| A arma parece crescer ou atravessar a mão | Desligar o rastro, observar o cabo e medir a lâmina em várias orientações | Usar o punho como origem e preservar as proporções. Evitar escala diferente em cada eixo |
| Só o brilho comunica o ataque | Ver a ação sem efeitos e depois com um único rastro | Identificar direção e momento do golpe pelo corpo antes de acrescentar impacto |
| O alvo perde vida cedo ou depois da esquiva | Avançar até um quadro antes do contato, cancelar e repetir sem cancelar | Conferir dano único, disparo, golpes extras e cancelamento separadamente |
| A sala some sob os efeitos | Combater perto de um pilar, na ponte e diante de um chefe preparando ataque | Manter visíveis os pés, a área de perigo e a rota de fuga |
| O teste vence, mas jogar continua confuso | Rever a mesma sequência a ¼ da velocidade e em tempo real, com som e sem som | Separar correção mecânica, sensação do controle e aprovação visual |
| O Pages parece não ter mudado | Comparar a versão do menu com a da Oficina em uma aba já usada | Conferir os identificadores dos scripts e aguardar a publicação antes de diagnosticar regressão |

## Se um dia houver retomada

1. Abrir a [Oficina](https://lochesystem.github.io/echoes-of-the-fallen/golpes.html?v=014). Escolher espada, primeiro golpe, direita e velocidade de um quarto. Desligar o rastro, ir a **Contato** e comparar os quadros 12, 13 e 14. Rever o ciclo inteiro, inclusive o retorno à guarda.
2. Exportar a folha atual e guardar uma gravação de referência. Alterar uma ação por vez. Comparar antes e depois com a mesma direção, altura, fundo e velocidade. A esquerda usa espelhamento. Conferir também costas, frente e diagonais.
3. Rodar localmente com `python -m http.server 8000` na raiz. Abrir [o jogo](http://localhost:8000/) e [a Oficina](http://localhost:8000/golpes.html). O progresso do navegador fica em `echoes01` por origem. O servidor local e o Pages têm salvamentos separados.
4. Testar primeiro contra um alvo, depois em grupo, na ponte, contra o Guardião de Coral e nas duas fases de Orynn. Verificar os três golpes, carregado, especial, esquiva, troca de direção, tiro e vitória. Rever a leitura em tela pequena.
5. Se a nova ação for convincente, aplicar o aprendizado às demais. Se a falha estiver no desenho, voltar à pose que falhou. Guardar a 0.1.4 como comparação.

### Evidências e limites da validação

Durante a 0.1.4, os testes locais em Chromium percorreram a campanha com cada arma escolhida diretamente, usando comandos simulados. Também foram verificados direção, contato, esquiva, carregado, especial, toque, pausa, desconexão de controle e exportação do visor. A contagem de 3.200 casos veio de quatro armas × cinco ações × cinco inclinações antes do espelhamento × 32 quadros. A checagem procurava pixels nas bordas da célula. Ela não avalia anatomia nem qualidade artística. Os scripts temporários desses testes não integram o repositório.

A versão do menu e o botão **Contato** da Oficina foram conferidos no Pages. Faltam testes físicos com GameSir em Android, medições de desempenho em aparelhos reais e sessões de equilíbrio com jogadores novos. O [roteiro em pausa](ROADMAP.md) guarda essas possibilidades. Nenhuma delas impede encerrar o projeto aqui.
