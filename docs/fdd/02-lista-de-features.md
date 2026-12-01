# 02. Lista de features

Formato: **Área > Atividade > Feature**. Cada feature segue `<ação> <resultado> <objeto>`.

Status: `Existe` = implementado; `Lacuna` = proposto, ainda não implementado.

---

## F1. Participantes

### F1.1 Cadastro
| ID | Feature | Status |
|---|---|---|
| F1.1.1 | Cadastrar participante com nome, função, tempo de empresa e time | Existe |
| F1.1.2 | Validar nome obrigatório, tamanho e unicidade sem diferenciar caixa | Existe |

### F1.2 Manutenção
| ID | Feature | Status |
|---|---|---|
| F1.2.1 | Editar dados de um participante | Existe |
| F1.2.2 | Excluir participante com confirmação em duas etapas | Existe |

### F1.3 Consulta
| ID | Feature | Status |
|---|---|---|
| F1.3.1 | Listar participantes com time e tempo de empresa | Existe |
| F1.3.2 | Selecionar participante em qualquer tela para carregar seu resultado | Existe |

---

## F2. Jogo Moving Motivators

### F2.1 Ordenação
| ID | Feature | Status |
|---|---|---|
| F2.1.1 | Ordenar os 10 motivadores de menos a mais importante com setas | Existe |
| F2.1.2 | Embaralhar a ordem inicial dos motivadores | Existe |
| F2.1.3 | Carregar a última ordem salva do participante | Existe |

### F2.2 Avaliação da mudança
| ID | Feature | Status |
|---|---|---|
| F2.2.1 | Escolher a mudança em discussão entre 9 opções pré-definidas | Existe |
| F2.2.2 | Descrever uma mudança própria com até 200 caracteres | Existe |
| F2.2.3 | Classificar o impacto de cada motivador como fortalece (▲), neutro (—) ou enfraquece (▼) | Existe |
| F2.2.4 | Mostrar o saldo ponderado e o alerta de motivadores importantes em queda | Existe |

### F2.3 Resultado individual
| ID | Feature | Status |
|---|---|---|
| F2.3.1 | Exibir o radar com a importância hoje, após a mudança e a média do time | Existe |
| F2.3.2 | Exibir os 3 motivadores mais importantes com descrição e efeito da mudança | Existe |
| F2.3.3 | Salvar o resultado do participante, substituindo o anterior | Existe |

---

## F3. Painel dos Times

| ID | Feature | Status |
|---|---|---|
| F3.1.1 | Filtrar o painel por Seal Team, Fênix Team ou compilado | Existe |
| F3.1.2 | Mostrar a votação top 3 e a posição média de cada motivador | Existe |
| F3.1.3 | Listar quem respondeu, com o top 3 de cada pessoa | Existe (revisar, ver R1 do PRD) |
| F3.2.1 | Exibir o painel compilado somente acima de N respostas | Lacuna |
| F3.3.1 | Exibir o painel por time sem nomes individuais | Lacuna |

---

## F4. Radar da Felicidade

### F4.1 Avaliação
| ID | Feature | Status |
|---|---|---|
| F4.1.1 | Avaliar 6 dimensões (EU, TIME, ORGANIZAÇÃO, ENTREGAS, PROCESSOS, FERRAMENTAS) na escala 1 a 4 | Existe |
| F4.1.2 | Exibir o hexágono e a média do participante selecionado | Existe |

### F4.2 Painel
| ID | Feature | Status |
|---|---|---|
| F4.2.1 | Comparar médias por dimensão entre Seal, Fênix e compilado | Existe |
| F4.2.2 | Listar as notas individuais de cada time com situação Salvo ou Pendente | Existe (revisar, ver R2 do PRD) |

---

## F5. Orientação

| ID | Feature | Status |
|---|---|---|
| F5.1.1 | Ler as instruções do jogo em "Como jogar" | Existe |
| F5.1.2 | Navegar entre as etapas por abas | Existe |

---

## F6. Acesso e Privacidade

Esta área não existe no código. Foi definida a partir do PRD v0.1 e do README, que alerta para a falta de login.

| ID | Feature | Status |
|---|---|---|
| F6.1.1 | Autenticar o facilitador antes de acessar o app | Lacuna |
| F6.2.1 | Mostrar ao participante só o próprio resultado individual | Lacuna |
| F6.2.2 | Exibir ao participante um aviso de finalidade e uso dos dados antes de responder | Lacuna |
| F6.3.1 | Registrar histórico de resultados por ciclo | Lacuna (Fase 3) |
| F6.4.1 | Gerar feedback individual com base nos 12 Passos para a Felicidade | Lacuna (Fase 2) |
| F6.5.1 | Registrar acordos e experimentos decorrentes do ciclo | Lacuna |

---

## Resumo

| Área | Features | Existe | Lacuna |
|---|---|---|---|
| F1 Participantes | 6 | 6 | 0 |
| F2 Jogo | 10 | 10 | 0 |
| F3 Painel | 5 | 3 | 2 |
| F4 Radar | 4 | 4 | 0 |
| F5 Orientação | 2 | 2 | 0 |
| F6 Acesso e Privacidade | 6 | 0 | 6 |
| **Total** | **33** | **25** | **8** |
