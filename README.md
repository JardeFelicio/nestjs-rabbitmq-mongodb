# NestJS RabbitMQ MongoDB Example

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-FF6600?style=for-the-badge&logo=rabbitmq&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)


Este projeto demonstra uma arquitetura de microsserviços simples utilizando NestJS, RabbitMQ e MongoDB para gerenciamento de pedidos. A aplicação é dividida em dois serviços principais: uma API que lida com requisições HTTP e um processo de worker que consome mensagens de uma fila.

## Descrição da Aplicação

O objetivo principal deste exemplo é ilustrar como usar o RabbitMQ para comunicação assíncrona entre serviços no contexto de uma aplicação NestJS, bem como o uso de bibliotecas compartilhadas para organizar código comum.

## Arquitetura

A arquitetura é composta por dois módulos principais:

*   **API (`apps/api`):**
    *   Expõe rotas RESTful para operações CRUD de pedidos.
    *   Para operações de leitura (GET), interage diretamente com o MongoDB.
    *   Para operações de escrita (POST, PUT, DELETE), publica as mensagens correspondentes em uma fila do RabbitMQ.
*   **Processador de Pedidos (`apps/orders-process`):**
    *   Atua como um worker, escutando a fila do RabbitMQ.
    *   Consome as mensagens de criação, atualização e exclusão de pedidos.
    *   Executa as operações de CRUD reais no MongoDB.

Esta abordagem garante que a API permaneça responsiva, delegando as operações de escrita mais demoradas para um processo assíncrono.

## Tecnologias Utilizadas

*   **NestJS:** Framework progressivo Node.js para construir aplicações eficientes e escaláveis.
*   **RabbitMQ:** Message broker de código aberto para comunicação assíncrona.
*   **MongoDB:** Banco de dados NoSQL baseado em documentos.
*   **Mongoose:** ODM (Object Data Modeling) para MongoDB em ambiente Node.js.
*   **Docker Compose:** Para orquestrar e gerenciar os serviços (MongoDB e RabbitMQ).

## Estrutura do Projeto

O projeto é configurado como um monorepo NestJS, utilizando `apps` para aplicações independentes e `libs` para bibliotecas de código compartilhado:

*   **`apps/api`:** Aplicação da API.
*   **`apps/orders-process`:** Aplicação do processador de pedidos.
*   **`libs/shared-database`:** Contém a configuração do MongoDB e os schemas compartilhados.
*   **`libs/shared-dtos`:** Define Data Transfer Objects (DTOs) para comunicação entre os serviços.
*   **`libs/shared-rabbitmq`:** Gerencia a configuração e a conexão com o RabbitMQ.

## Como Executar

Siga os passos abaixo para configurar e rodar a aplicação:

1.  **Variáveis de Ambiente:**
    Crie um arquivo `.env` na raiz do projeto baseado no `env.example` e preencha com as suas configurações.

2.  **Subir Serviços com Docker Compose:**
    Certifique-se de ter o Docker e Docker Compose instalados. Na raiz do projeto, execute:
    ```bash
    docker compose up -d
    ```
    Isso iniciará os contêineres do MongoDB e do RabbitMQ.

3.  **Instalar Dependências:**
    ```bash
    pnpm install
    ```

4.  **Iniciar as Aplicações:**
    Em terminais separados, inicie cada aplicação:

    *   **API:**
        ```bash
        pnpm start api
        ```
    *   **Processador de Pedidos:**
        ```bash
        pnpm start orders-process
        ```

## Exemplo de Uso

Um arquivo `requests.http` está disponível na raiz do projeto com exemplos de requisições HTTP para testar a API. Você pode usá-lo com extensões de cliente HTTP em seu IDE (como o VS Code REST Client).

**Exemplo de Fluxo:**

1.  Envie uma requisição `POST` para criar um pedido através da API (ela publicará a mensagem no RabbitMQ).
2.  O processador de pedidos (`orders-process`) consumirá a mensagem da fila e salvará o pedido no MongoDB.
3.  Envie uma requisição `GET` para a API para buscar o pedido recém-criado no MongoDB.

Este fluxo demonstra a comunicação assíncrona e o processamento distribuído das operações de pedidos.

