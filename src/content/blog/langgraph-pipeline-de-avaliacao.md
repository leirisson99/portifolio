---
title: "Como modelar um pipeline de avaliação com IA como grafo de estados (LangGraph)"
description: "Transcrição, score técnico, feedback de LLM e regras de progressão como nós independentes e testáveis — a arquitetura que usei no VoxMaster."
date: 2026-11-22
tags: ["LangGraph", "Agentes", "Arquitetura", "LLMs"]
draft: false
---

**Resposta curta:** quando um fluxo de IA tem etapas determinísticas e etapas com LLM, modelá-lo como um grafo de estados (em vez de uma função longa) deixa cada etapa independente, testável e com roteamento explícito. Foi assim que estruturei o pipeline de avaliação do [VoxMaster](/projetos/voxmaster/), uma plataforma de treino de dicção gamificado.

## O problema

No VoxMaster, o usuário grava um áudio lendo um texto-alvo. O sistema precisa transcrever, medir o quão aderente foi a fala, gerar feedback qualitativo e atualizar o progresso (nível, XP, streak). Em uma única função, isso vira um bloco difícil de testar: se o feedback do LLM falha, como saber se o erro foi na transcrição, no score ou no prompt?

## Por que um grafo

Um grafo de estados força três decisões de design:

- **Cada etapa é um nó** com entrada e saída claras sobre um estado compartilhado.
- **O roteamento é explícito.** Em vez de `if` espalhados, as arestas condicionais dizem para onde o fluxo vai.
- **Dá para testar cada nó isolado**, sem chamar LLM nos nós que são puramente determinísticos.

No VoxMaster, os nós são: transcrição, avaliação técnica, análise de cargo, decisão e avanço de nível.

## Separando o que é determinístico do que é LLM

A **avaliação técnica** não usa LLM. O áudio é transcrito com Whisper e o texto é comparado ao texto-alvo por distância de Levenshtein, o que gera um score de aderência reproduzível:

```ts
// score simples: 1 = idêntico, 0 = totalmente diferente
const score = 1 - levenshtein(alvo, transcrito) / Math.max(alvo.length, transcrito.length);
```

Só depois o **LLM entra**, para a análise qualitativa: ele recebe o resultado técnico e a profissão informada pelo usuário e gera um feedback contextualizado. Manter o número fora do LLM evita que a nota mude de uma execução para outra.

## Esboço do grafo

```ts
import { StateGraph, Annotation, START, END } from "@langchain/langgraph";

const Estado = Annotation.Root({
  audio: Annotation<Buffer>(),
  textoAlvo: Annotation<string>(),
  transcricao: Annotation<string>(),
  score: Annotation<number>(),
  feedback: Annotation<string>(),
});

const grafo = new StateGraph(Estado)
  .addNode("transcrever", transcrever)
  .addNode("avaliarTecnico", avaliarTecnico)
  .addNode("analisarCargo", analisarCargo)
  .addNode("decidir", decidir)
  .addNode("avancarNivel", avancarNivel)
  .addEdge(START, "transcrever")
  .addEdge("transcrever", "avaliarTecnico")
  .addEdge("avaliarTecnico", "analisarCargo")
  .addEdge("analisarCargo", "decidir")
  .addConditionalEdges("decidir", (s) => (s.score >= 0.8 ? "avancarNivel" : END))
  .addEdge("avancarNivel", END)
  .compile();
```

O código acima é uma versão simplificada para ilustrar a forma; o limiar de 0,8 é um exemplo, não a regra real do produto.

## O que ganhei com isso

1. **Testabilidade:** cada nó vira uma função com entrada e saída; os nós determinísticos têm testes unitários sem rede.
2. **Rastreabilidade:** ao ler o estado final, dá para ver o que cada etapa produziu.
3. **Evolução segura:** adicionar uma etapa (por exemplo, uma verificação de segurança no feedback) é inserir um nó e uma aresta, sem reescrever o fluxo.

## Quando não usar

Se o fluxo é linear, curto e tem uma única chamada de LLM, um grafo é excesso. A estrutura compensa quando há **mais de uma etapa com decisão** entre elas.

*Quer ver o projeto completo? Veja a [página do VoxMaster](/projetos/voxmaster/).*
