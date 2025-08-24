# Projeto Docker + Node.js + Nginx

Este é meu primeiro projeto com **Docker**.  
Nele eu criei um container para uma aplicação Node.js e usei o **Nginx** como proxy reverso.

## Estrutura
- `node/` → aplicação Node.js com Dockerfile
- `nginx/` → configuração do Nginx (`default.conf`)
- `docker-compose.yaml` → orquestração dos containers

## Como rodar
```bash
docker compose up -d --build

Depois acesse: http://localhost:8080
