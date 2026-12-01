# Documentação FDD: Motivadores em Movimento

Documentação de requisitos no formato **Feature-Driven Development (FDD)**, a partir do PRD v0.1.

## Arquivos

| Arquivo | Conteúdo | Processo FDD |
|---|---|---|
| [01-modelo-global.md](01-modelo-global.md) | Áreas do domínio, entidades e relações | 1. Desenvolver o modelo global |
| [02-lista-de-features.md](02-lista-de-features.md) | Áreas > Atividades > Features, com status atual | 2. Construir a lista de features |
| [03-historias-de-usuario.md](03-historias-de-usuario.md) | Histórias de usuário com critérios de aceite | Apoio aos processos 3 a 5 |

Os processos 3 (planejar por feature), 4 (desenhar por feature) e 5 (construir por feature) ficam para a próxima etapa.

## Convenções

- **Feature:** formato `<ação> <resultado> <objeto>`, por exemplo, "Salvar resultado do participante".
- **Identificadores:** `F<área>.<atividade>.<feature>` para features e `HU-NN` para histórias.
- **Status:**
  - `Existe`: já implementado no código atual.
  - `Lacuna`: exigido pelo PRD ou pelo uso real, mas ainda não implementado.
- **Critérios de aceite:** no formato Dado / Quando / Então.

## Estado atual x PRD v0.1

O código atual (commit `42facb9`) difere do PRD v0.1 em pontos que afetam as histórias. Ficam registrados aqui até o PRD ser corrigido.

1. **Stack:** o repositório usa **Vercel** (funções em `/api`) e **Neon Postgres**. O PRD cita Supabase e Netlify; esses dados vieram da memória e estão errados.
2. **Autenticação:** não existe. O README avisa que quem tiver o link pode ver e alterar cadastros e notas.
3. **Anonimato:** o painel dos times exibe o nome de cada participante com seu top 3, e a tabela de notas individuais também mostra nomes. Isso contradiz o RNF01 do PRD. As histórias HU-17 e HU-20 tratam disso.
4. **RLS:** não se aplica, porque o banco é Postgres puro sem RLS. O controle de acesso precisa ser feito na API.
5. **Feedback individual (12 Passos):** não existe no código. O que existe são as notas individuais do Radar da Felicidade (HU-20).
