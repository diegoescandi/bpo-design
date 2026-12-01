# Olhar Criativo: critérios de validação (v1)

Base de referência do agente que confere cada arte antes de o cliente ver.
Extraída de 20 apresentações de marca da Escandi, de 16 exemplos de construção de estampas enviados pelo Diego e do portfólio de John John Dias no Behance (referência externa de acabamento).

Na etapa 2 este arquivo vira a instrução do agente. As imagens em `referencias/` entram como exemplos do padrão aprovado.

## Como o agente decide

Recebe: a arte, o pedido do cliente e o Kit de Marca do cliente.
Devolve um de três resultados, com o motivo em uma frase:

- `aprovada`: cumpre os quatro blocos abaixo.
- `refazer`: tem erro objetivo. Volta para o motor sem o cliente ver.
- `aprovada com aviso`: está correta, mas a linha visual é diferente da do Kit de Marca. Vai para o cliente com o aviso "fora da linha visual da marca", e ele decide se aprova.

O que é erro objetivo (sempre `refazer`): logo errado ou deformado, erro de português ou de dado, texto ilegível, informação do pedido faltando, imagem com defeito.
O que é linha visual diferente (fica a critério do usuário): cor, fonte, estampa, tipo de foto ou composição que não seguem o padrão da marca. Definido pelo Diego em 01/12/2026.

## 1. Marca

- Usa só as cores do Kit de Marca. Nas referências, cada marca trabalha com 2 a 3 cores dominantes e 1 neutro. Cor fora da paleta reprova.
- Usa só as fontes do Kit de Marca: uma para título e, no máximo, uma para texto.
- O logo aparece uma vez, pequeno, num canto ou no rodapé, na versão certa para o fundo (clara em fundo escuro, escura em fundo claro), com respiro em volta. Logo esticado, recolorido, com sombra ou contorno reprova.
- O elemento gráfico da marca (estampa, símbolo, forma) aparece na peça. Peça que poderia ser de qualquer empresa reprova.
- O texto segue o tom de voz e não usa o que a marca proíbe (cada Kit lista "como fala" e "como não fala").

## 2. Leitura

- Uma ideia por peça. Título curto, de até 8 palavras, e no máximo um texto de apoio.
- Dois níveis de hierarquia: o título domina, o apoio é claramente menor.
- Texto nunca fica solto sobre área movimentada da foto. Vai em bloco de cor chapada ou em área limpa da imagem.
- Contraste alto entre texto e fundo. Texto precisa ser lido no celular sem zoom.
- Margem de segurança em todos os lados. Nada encostado na borda, a não ser elemento "estourado" de propósito.
- Português correto. Erro de ortografia ou de dado (preço, data, nome) reprova sempre.

## 3. Estética

Padrões que se repetem nas referências aprovadas:

- **Blocos de cor chapada.** Fundo liso, sem degradê decorativo, sem brilho, sem sombra projetada em texto.
- **Composição em blocos.** A peça é dividida em áreas claras: foto de um lado, cor do outro, ou grade modular. Alinhamento consistente, quase sempre à esquerda.
- **Foto como janela.** A foto entra recortada num bloco ou numa máscara com a forma do símbolo (D'Origem, D'Vinos, Vivilo, CR Ótica, IMAC). Uma foto forte vale mais que várias.
- **Gente e produto de verdade.** Foto do cliente ou do banco da marca, com luz natural. Foto com cara de banco genérico, ou imagem de IA com defeito (mãos, rostos, texto torto), reprova.
- **Estampa em área definida.** A estampa ocupa um bloco, uma faixa ou o fundo inteiro. Nunca passa por trás do texto atrapalhando a leitura.
- **Respiro.** Sobra espaço vazio. Marcas premium (NUSK, One Group, Celso Torres, Evoclear) usam ainda mais respiro, pouca saturação e letras espaçadas. Marcas populares (IMAC, D'Origem, CR Ótica) usam cor viva, formas arredondadas e gente sorrindo. A peça segue o registro da marca.
- **Série com variação.** Peças do mesmo cliente mudam a composição entre si, mas mantêm cores, fontes e elementos. Três posts iguais em sequência reprovam.

Reprova direto: ícone genérico de banco, emoji, clip-art, moldura, mais de duas fontes, excesso de elementos, texto centralizado e alinhado à esquerda na mesma peça, elementos desalinhados.

## 4. Faz sentido

- A peça responde ao que foi pedido: tipo, formato, medidas e prazo.
- Todas as informações do pedido estão na arte (oferta, preço, data, contato). Nada inventado.
- A mensagem conversa com o posicionamento e a tagline da marca.
- A imagem tem relação com o texto.
- Não faz promessa que o tom de voz proíbe (ex.: Oxiliv não fala "cura garantida"; NUSK não fala em transformação exagerada).

## Como usar a estampa da marca

As 16 técnicas enviadas pelo Diego (pasta `referencias/estampas/`). O motor escolhe uma por peça e o Olhar Criativo confere se foi bem aplicada:

1. Estampa construída a partir do símbolo
2. Padronagem por repetição do símbolo
3. Recorte do símbolo
4. Padronagem de um recorte do símbolo
5. Padronagem a partir de um retalho do símbolo
6. Espelhamento de um recorte do símbolo
7. Símbolo ampliado em recorte
8. Outline (símbolo ou forma só em linha)
9. Padronagem com stroke
10. Padronagem com stroke construída a partir do símbolo
11. Padronagem com nome
12. Nome estourado na lateral
13. Nome estourado de fundo
14. Combinação de padronagens
15. Padronagem e símbolo estourado para propaganda
16. Aplicações para propaganda (foto recortada pela forma da marca)

Regras: uma técnica principal por peça; no máximo duas cores na estampa; o símbolo estourado pode sangrar na borda, o texto não.

## Referência externa de acabamento

Portfólio de John John Dias (behance.net/jdsanbr). Os 24 cases mais recentes foram vistos um a um e estão descritos em `referencia-john-john-dias.md`. Resumo do que observar, sem copiar as peças:

- base preto e branco com uma única cor dona da marca;
- tipografia grande tratada como imagem;
- padrão do símbolo aplicado grande, estourado;
- foto tratada na cor da marca ou em P&B;
- série de posts coesa e variada.

## O que ainda falta para a v2

- Exemplos reais de peça "fora da linha visual", para o agente calibrar o aviso. Hoje a base só tem exemplos aprovados.
- Os 48 cases mais antigos do John John Dias, se o Diego quiser.
- Teste de calibração: Diego e agente julgam as mesmas 30 peças.
- As correções registradas pelo designer na fila de suporte entram aqui como novas regras.
