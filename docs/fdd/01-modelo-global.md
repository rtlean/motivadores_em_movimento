# 01. Modelo global

Áreas do domínio e entidades, extraídas do código atual (`logic.js`, `schema.sql`, `App.jsx`) e do PRD v0.1.

## Áreas do domínio

| Área | Responsabilidade |
|---|---|
| **Participantes** | Cadastro das pessoas dos times Seal Team e Fênix Team |
| **Jogo Moving Motivators** | Ordenar os 10 motivadores, avaliar o impacto de uma mudança e ver o resultado |
| **Painel dos Times** | Visões agregadas por time e compilada dos motivadores |
| **Radar da Felicidade** | Avaliação em 6 dimensões na escala 1 a 4, com painel por time |
| **Orientação** | Instruções de uso ("Como jogar") e navegação entre etapas |
| **Acesso e Privacidade** | Autenticação, visibilidade dos dados e anonimato (lacunas do PRD) |

## Entidades

```mermaid
classDiagram
    class Participante {
        +uuid id
        +string nome  (1..100, único sem caixa)
        +string funcao (até 100)
        +string tempo  (4 faixas)
        +string time  (Seal Team | Fênix Team)
    }
    class Resultado {
        +uuid participante_id  (1 por participante)
        +Motivador[] ordem  (permutação dos 10)
        +map imp  (motivador -> -1 | 0 | 1)
        +map fel  (dimensão -> 1 a 4)
        +string mudanca  (até 200)
        +timestamp updated_at
    }
    class Motivador {
        +string id  (10 valores fixos)
    }
    class DimensaoFelicidade {
        +string k  (6 valores fixos)
    }
    class Mudanca {
        +string opcao  (9 opções + Outra)
    }
    Participante "1" -- "0..1" Resultado : salva
    Resultado "1" --> "10" Motivador : ordena
    Resultado "1" --> "0..6" DimensaoFelicidade : avalia
    Resultado "1" --> "0..1" Mudanca : avalia
```

## Regras de negócio já implementadas

- **Motivadores:** os 10 motivadores são fixos (Status, Poder, Relação, Aceitação, Maestria, Liberdade, Ordem, Curiosidade, Honra, Meta).
- **Saldo ponderado:** soma `impacto × (10 − posição)`. A posição 1 é a mais importante e vale 10 pontos.
- **Alerta:** dispara quando um dos 3 mais importantes cai (▼) ou um dos 3 menos importantes sobe (▲).
- **Um resultado por participante:** salvar de novo substitui o anterior. Não há histórico.
- **Exclusão em cascata:** excluir o participante remove o resultado dele.
- **Radar da Felicidade:** cada dimensão aceita nota de 1 a 4. As dimensões são EU, TIME, ORGANIZAÇÃO, ENTREGAS, PROCESSOS e FERRAMENTAS.

## Regras de negócio propostas (ainda não implementadas)

- Nenhum agregado é exibido com menos de N = 5 respostas (confirmado).
- Participante vê só o próprio resultado individual.
- Facilitador precisa estar autenticado para acessar o app.
- Histórico de resultados por ciclo, para comparação entre ciclos (Fase 3).
