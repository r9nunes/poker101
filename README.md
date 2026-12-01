# Poker101

Poker101 é um projeto didático para aprender os fundamentos do poker. A aplicação V1 roda no navegador, sem backend, cadastro ou dependências de serviços externos. O progresso fica no armazenamento local do navegador.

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

## Recursos V1

- Percurso recomendado M00–M05 com início livre.
- Conteúdo e glossário em português.
- Sessões de treino nos quatro tipos de exercício, com correção e feedback.
- Progresso e reinício armazenados no navegador atual.
- Build da aplicação e edição do material identificados no rodapé; valores mantidos em `src/version-info.js`.

O uso não requer conexão com a internet quando servido localmente. Não há PWA nem suporte offline hospedado nesta versão.
