---
title: "Chatbot para WhatsApp: por regras ou com IA? Como escolher para a sua empresa"
description: "Quando um fluxo de menus resolve, quando vale usar IA com RAG e por que o modelo híbrido costuma funcionar melhor no atendimento de pequenas e médias empresas."
date: 2026-11-22
tags: ["Chatbot", "WhatsApp", "IA Aplicada", "Atendimento"]
draft: false
---

**Resposta curta:** use chatbot por regras quando as perguntas são poucas e previsíveis; use IA quando os clientes perguntam de formas variadas e a resposta está em documentos da empresa. Na prática, o melhor resultado costuma ser **híbrido**: fluxo fixo para o que é crítico e IA para o que é variável.

## Chatbot por regras

Segue um fluxo definido: menus, botões e respostas fixas.

- **Vantagens:** previsível, barato de operar e fácil de auditar.
- **Limites:** o cliente que foge do menu fica sem resposta, e cada nova situação exige alterar o fluxo.
- **Bom para:** horários, endereço, segunda via, status de pedido e agendamento.

## Chatbot com IA

Usa um modelo de linguagem (LLM) para entender perguntas escritas livremente. Para responder com os dados da empresa, costuma-se usar **RAG**: o sistema busca trechos de manuais, FAQs e catálogos e entrega ao modelo como contexto.

- **Vantagens:** entende variações de linguagem e cobre muito mais perguntas sem desenhar um fluxo para cada uma.
- **Limites:** custo por uso do modelo, risco de resposta incorreta se a base de conhecimento for ruim e necessidade de monitorar as conversas.
- **Bom para:** suporte técnico, dúvidas sobre produtos e serviços, triagem de chamados.

## O modelo híbrido

Em projetos de atendimento, o que costuma funcionar é combinar os dois:

1. **Fluxo fixo** para o que não pode errar: preço, prazo, status de pedido, dados que vêm do ERP.
2. **IA com RAG** para dúvidas abertas, sempre limitada ao conteúdo aprovado pela empresa.
3. **Passagem para uma pessoa** quando o bot não tem confiança ou o cliente pede.

Foi a abordagem que usei no atendimento via WhatsApp da Justiça Federal do Amazonas, com n8n, um LLM e integração ao GLPI: o que era repetitivo foi automatizado, e a abertura de chamados caiu de horas para segundos.

## O que define o custo

- Número de fluxos e de integrações (ERP, CRM, agenda).
- Volume de mensagens e o custo da API oficial do WhatsApp.
- Uso de IA: consumo do modelo de linguagem e manutenção da base de conhecimento.
- Acompanhamento depois do lançamento, que é onde o bot melhora de verdade.

## Como decidir

| Situação | Caminho |
|---|---|
| Poucas perguntas, sempre iguais | Regras |
| Muitas dúvidas abertas, respostas em documentos | IA com RAG |
| Dados em tempo real (pedido, estoque) | Regras ou ferramentas ligadas ao sistema |
| Atendimento misto | Híbrido |

*Quer avaliar o seu caso? Veja a [consultoria de chatbot em Santa Catarina](/consultoria-chatbot/).*
