# Poker101

Poker101 é um projeto didático para aprender poker. A aplicação roda no navegador, sem backend, cadastro ou dependências de serviços externos. O progresso fica no armazenamento local do navegador.

## Executar localmente

Na raiz do projeto, inicie um servidor HTTP simples:

```powershell
python -m http.server 8000
```

Se `python` não estiver no PATH do Windows, use:

```powershell
py -m http.server 8000
```

Abra `http://localhost:8000` no navegador. Para parar o servidor, pressione `Ctrl+C` no terminal.

Não abra `index.html` diretamente como arquivo: os módulos JavaScript e o carregamento dos conteúdos locais precisam de um servidor HTTP. A mesma pasta pode ser publicada em hospedagem estática que sirva arquivos HTML, CSS, JavaScript e Markdown.

## Conteúdo e recursos

- Percurso recomendado M00–M11 com início livre; M06–M09 apresentam regras de No-Limit, M10 probabilidades e M11 decisões pré-flop introdutórias.
- Conteúdo e glossário em português, incluindo consulta rápida das regras V2.
- Sessões de treino com seis tópicos, prática de probabilidades e estratégia, simulação guiada e histórico local.
- Progresso V1 e histórico V2 no navegador atual; a página de progresso permite baixar e importar backups JSON, com mesclagem, substituição e revisão de conflitos.
- Build da aplicação e edição do material identificados no rodapé; valores mantidos em `src/version-info.js`.

O uso não requer conexão com a internet quando servido localmente. Não há PWA nem suporte offline hospedado nesta versão.
