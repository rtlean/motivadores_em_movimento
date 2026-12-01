# 03. Histórias de usuário

Cada história segue o formato **Como** <papel>, **quero** <ação>, **para** <benefício>, com critérios de aceite em Dado / Quando / Então.

**Papéis**
- **Facilitador:** Agile Master que conduz o jogo nos times.
- **Participante:** membro do Seal Team ou do Fênix Team.
- **Liderança:** gestão que consulta o painel compilado (proposto).

Status: `Existe` = implementado; `Lacuna` = proposto, ainda não implementado.

---

## F1. Participantes

### HU-01 · Cadastrar participante · F1.1.1 · Existe
**Como** facilitador, **quero** cadastrar um participante com nome, função, tempo de empresa e time, **para** que ele possa jogar.

- Dado que o formulário tem nome preenchido, quando clico em "Cadastrar", então o participante aparece na tabela e no seletor.
- Dado que o nome está vazio, quando clico em "Cadastrar", então vejo "Informe o nome." e nada é gravado.

### HU-02 · Impedir nomes duplicados · F1.1.2 · Existe
**Como** facilitador, **quero** ser avisado quando o nome já existe, **para** não duplicar pessoas.

- Dado que já existe "Ana Souza", quando cadastro "ana souza", então vejo "Já existe um participante com esse nome." e nada é gravado.

### HU-03 · Editar participante · F1.2.1 · Existe
**Como** facilitador, **quero** editar os dados de um participante, **para** corrigir ou mover uma pessoa de time.

- Dado um participante na tabela, quando clico em "Editar", então o formulário é preenchido com os dados dele.
- Dado que salvo a edição, então a tabela e o seletor mostram os dados novos.

### HU-04 · Excluir participante · F1.2.2 · Existe
**Como** facilitador, **quero** excluir um participante com confirmação, **para** evitar exclusões acidentais.

- Dado que clico em "Excluir", então o botão passa a "Confirmar exclusão" e nada é excluído ainda.
- Dado que confirmo, então o participante e o resultado salvo dele são removidos.

### HU-05 · Ver participantes por time · F1.3.1 · Existe
**Como** facilitador, **quero** ver a lista de participantes com time e tempo de empresa, **para** conferir quem está cadastrado.

- Dado que há participantes cadastrados, então a tela mostra a contagem total e a tabela com nome, função, tempo e time.
- Dado que não há participantes, então vejo "Nenhum participante cadastrado ainda."

---

## F2. Jogo Moving Motivators

### HU-06 · Ordenar motivadores · F2.1.1 · Existe
**Como** participante, **quero** ordenar os 10 motivadores do menos ao mais importante, **para** registrar o que me move.

- Dado a lista inicial, quando clico em ◀ ou ▶ num cartão, então ele troca de posição com o vizinho.
- Dado que estou na primeira ou na última posição, quando clico na seta que sairia da lista, então nada muda.

### HU-07 · Embaralhar a ordem · F2.1.2 · Existe
**Como** participante, **quero** embaralhar a ordem inicial, **para** não começar com um viés de posição.

- Dado que clico em "Embaralhar", então os 10 motivadores aparecem em outra ordem e continuam todos presentes.

### HU-08 · Retomar ordem salva · F2.1.3 · Existe
**Como** facilitador, **quero** que a ordem salva do participante seja carregada ao selecioná-lo, **para** continuar de onde parei.

- Dado um participante com resultado salvo, quando seleciono essa pessoa, então a ordem, os impactos e a mudança aparecem como foram salvos.
- Dado um participante sem resultado, então a ordem começa na sequência padrão.

### HU-09 · Escolher a mudança · F2.2.1 e F2.2.2 · Existe
**Como** participante, **quero** escolher a mudança em discussão numa lista ou descrever uma mudança própria, **para** avaliar o impacto de algo que de fato acontece no time.

- Dado que escolho uma das 9 opções, então ela é usada no resultado.
- Dado que escolho "Outra (descrever)", quando escrevo até 200 caracteres, então o texto é usado como mudança.

### HU-10 · Classificar o impacto de cada motivador · F2.2.3 · Existe
**Como** participante, **quero** indicar se a mudança fortalece (▲), não afeta (—) ou enfraquece (▼) cada motivador, **para** medir o efeito dela.

- Dado um motivador, quando clico em ▲, ▼ ou —, então o botão fica marcado e os outros são desmarcados.

### HU-11 · Ver o saldo e o alerta · F2.2.4 · Existe
**Como** participante, **quero** ver o saldo ponderado e um alerta quando algo importante está em risco, **para** saber se a mudança tende a motivar ou desmotivar.

- Dado que o saldo é positivo, então vejo "a mudança tende a motivar" em verde.
- Dado que o saldo é negativo, então vejo "a mudança tende a desmotivar" em vermelho.
- Dado que um dos 3 motivadores mais importantes está em ▼, então vejo o aviso "Atenção" com convite à reflexão.

### HU-12 · Ver o radar dos motivadores · F2.3.1 · Existe
**Como** participante, **quero** comparar no radar a importância hoje, a importância após a mudança e a média do meu time, **para** enxergar meu lugar em relação ao time.

- Dado um participante com resultado e outros do mesmo time salvos, então o radar mostra três séries: hoje, após a mudança e média do time.
- Dado que nenhum outro participante do time salvou, então a série da média não aparece.

### HU-13 · Ver os 3 motivadores principais · F2.3.2 · Existe
**Como** participante, **quero** ver meus 3 motivadores mais importantes com a descrição e o efeito da mudança, **para** conversar sobre eles com o time.

- Dado a ordem atual, então são exibidos os 3 primeiros com descrição e efeito (fortalece, neutra ou enfraquece).

### HU-14 · Salvar o resultado · F2.3.3 · Existe
**Como** facilitador, **quero** salvar o resultado de um participante, **para** alimentar os painéis.

- Dado um participante selecionado, quando clico em "Salvar participante no time", então vejo "[nome] salvo no [time]."
- Dado que salvo de novo, então o resultado anterior é substituído. Não existe histórico.
- Dado que a API falha, então vejo a mensagem de erro e o resultado não é perdido na tela.

---

## F3. Painel dos Times

### HU-15 · Filtrar o painel · F3.1.1 · Existe
**Como** facilitador, **quero** ver o painel do Seal Team, do Fênix Team ou do compilado, **para** comparar ou olhar um time por vez.

- Dado que escolho um filtro, então a tabela e a lista de participantes mostram só os resultados daquele recorte.

### HU-16 · Ranking de motivadores · F3.1.2 · Existe
**Como** facilitador, **quero** ver quantas pessoas colocaram cada motivador no top 3 e a posição média, **para** identificar o que mais move o time.

- Dado um recorte com resultados, então os motivadores são ordenados por votação e, em empate, pela posição média.
- Dado que a legenda diz "1 = mais importante", então a posição média segue essa convenção.

### HU-17 · Ver quem respondeu · F3.1.3 · Existe, revisar
**Como** facilitador, **quero** ver quem já respondeu e o top 3 de cada pessoa, **para** acompanhar a participação.

> **Atenção (R1 do PRD):** esta história expõe o top 3 individual com nome. Em times de 8 a 12 pessoas, isso pode identificar respostas. O ideal é mostrar só a contagem de respostas, sem nome nem top 3 individual.

- Dado o painel com 3 respostas salvas, então vejo as 3 pessoas com o top 3 de cada uma.

### HU-18 · Esconder recortes pequenos · F3.2.1 · Lacuna
**Como** facilitador, **quero** que o painel compilado só apareça quando tiver N respostas ou mais, **para** que nenhuma resposta seja identificável.

- Dado que há menos de N respostas em um recorte, então o painel mostra "Respostas insuficientes para exibir" no lugar dos números.
- Dado que N é atingido, então o painel exibe os valores normalmente.

### HU-19 · Painel por time sem nomes · F3.3.1 · Lacuna
**Como** participante, **quero** ver o resultado do meu time sem que meus colegas vejam minhas respostas, **para** responder com honestidade.

- Dado o painel por time, então não aparece nome de participante nem top 3 individual.

---

## F4. Radar da Felicidade

### HU-20 · Avaliar a felicidade no time · F4.1.1 · Existe
**Como** participante, **quero** avaliar de 1 a 4 seis dimensões (EU, TIME, ORGANIZAÇÃO, ENTREGAS, PROCESSOS e FERRAMENTAS), **para** medir como estou em cada uma delas.

- Dado uma dimensão, quando escolho uma nota de 1 a 4, então ela fica marcada e as outras são desmarcadas.
- Dado que escolho todas as notas e salvo, então o hexágono reflete os valores escolhidos.

### HU-21 · Ver o próprio hexágono · F4.1.2 · Existe
**Como** participante, **quero** ver meu hexágono e minha média, **para** entender meu quadro atual.

- Dado que avaliei pelo menos uma dimensão, então vejo a média de 1 a 4 e o hexágono.
- Dado que não avaliei nenhuma dimensão, então a média aparece como "—".

### HU-22 · Comparar médias por time · F4.2.1 · Existe
**Como** facilitador, **quero** comparar as médias de cada dimensão entre Seal, Fênix e compilado, **para** achar onde os times estão mais fortes ou fracos.

- Dado que os dois times têm notas, então a tabela mostra a média de cada dimensão nas três colunas.

### HU-23 · Acompanhar quem falta avaliar · F4.2.2 · Existe, revisar
**Como** facilitador, **quero** ver quem já salvou o radar e quem está pendente, **para** cobrar a participação.

> **Atenção (R2 do PRD):** a tabela de notas individuais mostra o nome e as notas de cada pessoa. Sem autenticação, qualquer pessoa com o link vê essas notas. O ideal é mostrar só a situação (Salvo ou Pendente) e a média do time.

- Dado um time com 2 de 4 pessoas salvas, então o cabeçalho mostra "2 de 4 salvos".
- Dado uma pessoa sem resultado, então a situação dela aparece como "Pendente".

---

## F5. Orientação

### HU-24 · Entender o jogo antes de começar · F5.1.1 · Existe
**Como** participante, **quero** ler como jogar e as dicas antes de começar, **para** entender a dinâmica sem precisar de explicação.

- Dado que abro o app, então a primeira tela é "Como jogar", com as etapas e dicas para a conversa depois do jogo.

### HU-25 · Navegar entre as etapas · F5.1.2 · Existe
**Como** participante, **quero** ir de uma etapa para outra pelas abas, **para** voltar a qualquer parte do jogo.

- Dado que clico em uma aba, então a tela correspondente é exibida e a aba fica destacada.

---

## F6. Acesso e Privacidade

### HU-26 · Proteger o acesso do facilitador · F6.1.1 · Lacuna (bloqueante)
**Como** facilitador, **quero** entrar com login antes de acessar o app, **para** que pessoas de fora do time não vejam nem alterem os dados.

> **Bloqueante:** o README diz que quem tiver o link pode ver e alterar cadastros e notas. Isso precisa ser resolvido antes de qualquer dado real.

- Dado que acesso o app sem login, então sou redirecionado para a tela de entrada.
- Dado que chamo a API sem autenticação, então recebo 401.

### HU-27 · Ver só o próprio resultado · F6.2.1 · Lacuna
**Como** participante, **quero** que só eu veja meu resultado individual, **para** ter segurança para responder.

- Dado que um participante está logado, então ele acessa só o próprio resultado individual.
- Dado que a liderança acessa o app, então ela vê somente agregados, sem respostas individuais.

### HU-28 · Informar a finalidade antes de responder · F6.2.2 · Lacuna
**Como** participante, **quero** ler para que minhas respostas serão usadas antes de responder, **para** decidir com consciência o que compartilho.

- Dado que abro o jogo pela primeira vez, então vejo um aviso com finalidade, quem vê os dados e como são usados.
- Dado que não aceito o aviso, então não consigo salvar meu resultado.

### HU-29 · Guardar histórico por ciclo · F6.3.1 · Lacuna (Fase 3)
**Como** facilitador, **quero** guardar o resultado de cada ciclo sem substituir o anterior, **para** comparar a evolução do time.

- Dado que salvo um novo ciclo, então o ciclo anterior continua disponível.
- Dado dois ciclos do mesmo time, então consigo ver a variação de cada motivador e de cada dimensão.

### HU-30 · Feedback individual com os 12 Passos · F6.4.1 · Lacuna (Fase 2)
**Como** participante, **quero** receber um feedback individual com base nos 12 Passos para a Felicidade, **para** saber o que posso fazer com meu resultado.

> **Pendente:** o conteúdo dos 12 Passos ainda não foi definido nem está no código. Conferir a fonte oficial da Gestão 3.0 antes de implementar.

- Dado que salvei o radar, então vejo, só para mim, o feedback correspondente às dimensões que avaliei.

### HU-31 · Registrar acordos do ciclo · F6.5.1 · Lacuna
**Como** facilitador, **quero** registrar os acordos e experimentos definidos depois do jogo, **para** transformar o diagnóstico em ação.

- Dado um time com ciclo salvo, quando registro um acordo com descrição e responsável, então ele aparece no painel do time.
- Dado um ciclo sem acordo registrado, então o painel mostra esse ciclo como "sem ação definida".

---

## Resumo

| Área | Histórias | Existe | Lacuna |
|---|---|---|---|
| F1 Participantes | HU-01 a HU-05 | 5 | 0 |
| F2 Jogo | HU-06 a HU-14 | 9 | 0 |
| F3 Painel | HU-15 a HU-19 | 3 | 2 |
| F4 Radar | HU-20 a HU-23 | 4 | 0 |
| F5 Orientação | HU-24 a HU-25 | 2 | 0 |
| F6 Acesso e Privacidade | HU-26 a HU-31 | 0 | 6 |
| **Total** | **31** | **23** | **8** |

Histórias que ainda precisam de revisão de anonimato: HU-17 e HU-23.
Bloqueante antes de dados reais: HU-26.
