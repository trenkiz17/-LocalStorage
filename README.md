# Agenda local

[Experimentar no navegador](https://trenkiz17.github.io/-LocalStorage/)

Uma agenda demonstrativa construída com HTML, CSS e JavaScript. Comecei com um exercício de cartões e formulários e transformei a página em uma aplicação com pesquisa, favoritos e edição de registros.

## Experimente

1. Busque **fabio** sem acento para encontrar Fábio Dias.
2. Marque a estrela e filtre por **Favoritos**.
3. Crie um contato fictício, altere o grupo e recarregue a página para testar a persistência.

## Como funciona

O navegador guarda os contatos e a preferência de tema em chaves próprias do `localStorage`. A agenda usa exemplos fictícios e não envia os contatos a um servidor. Evite inserir informações pessoais em uma demonstração pública.

O formulário usa `dialog` nativo. A pesquisa normaliza acentos e a interface respeita os modos claro e escuro. Os endereços antigos redirecionam para a tela principal.

Execute `node agenda.test.cjs` para testar busca e filtros. Para rodar localmente, execute `python -m http.server 8000 --bind 127.0.0.1` e abra [localhost:8000](http://localhost:8000).

## Organização

Combine a busca por nome com o grupo e os favoritos. Alterne a ordem alfabética e a apresentação em lista ou cartões. O navegador guarda a preferência de visualização.

O formulário impede e-mails duplicados. A ação **Desfazer** recupera a última exclusão enquanto a página estiver aberta. Use dados fictícios. Os dados ficam no navegador.
