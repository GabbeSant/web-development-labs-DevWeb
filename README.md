# Web Development Labs

Doze atividades de **HTML, CSS e JavaScript** reunidas em um catálogo interativo. O material parte dos exercícios de Desenvolvimento Web do curso de Análise e Desenvolvimento de Sistemas da Faculdade SENAI.

![Catálogo com filtros de tecnologia, busca e três atividades em destaque](docs/screenshots/catalogo.png)

[Ver Flexbox em execução](docs/screenshots/flexbox.png) · [Ver o catálogo no celular em tema escuro](docs/screenshots/catalogo-escuro.png)

## Como explorar

No [catálogo](index.html), filtre pela tecnologia principal ou pesquise por um conceito, como `callback` ou `box-sizing`. A busca ignora acentos. Cada página dá acesso à próxima atividade da mesma tecnologia e ao catálogo.

Para começar, abra **Flexbox na prática**, selecione o quinto exemplo e compare a ordem dos números com a disposição dos itens. Restaure o exemplo para repetir o teste.

| Área | Atividade | Experimento |
| --- | --- | --- |
| HTML | [Estrutura e texto](atividades/texto.html) | Ative as etiquetas de uma página institucional fictícia. |
| HTML | [Imagens e links](atividades/midia.html) | Altere o tamanho da imagem e observe quando o navegador muda a fonte. |
| HTML | [Tabelas](atividades/tabelas.html) | Compare cabeçalhos verticais e horizontais, `rowspan` e `colspan`. |
| HTML | [Formulários](atividades/formularios.html) | Teste controles nativos e confira os dados antes de limpar. |
| CSS | [Seletores e cascata](atividades/seletores.html) | Localize elementos no DOM e teste a prioridade das regras. |
| CSS | [Cores e fundos](atividades/cores.html) | Converta uma cor, ajuste a opacidade e repita um padrão. |
| CSS | [Box model e bordas](atividades/box-model.html) | Meça a caixa e compare `inline`, `inline-block` e `block`. |
| CSS | [Flexbox na prática](atividades/flexbox.html) | Edite cinco layouts e inspecione as regras CSS. |
| JavaScript | [Eventos e DOM](atividades/dom.html) | Some números, mude o fundo e percorra as etapas de um convite. |
| JavaScript | [Lógica e decisões](atividades/logica.html) | Explore seis desafios de arrays, cálculos e decisões. |
| JavaScript | [Laços e funções](atividades/lacos.html) | Compare três laços, converta temperaturas e teste callbacks. |
| JavaScript | [Catálogo de ativos](atividades/json.html) | Leia os dados de quatro ativos e simule o registro de entrada. |

Os links da tabela apontam para o código HTML no GitHub. As interações funcionam ao abrir as páginas no navegador.

## Execução local

Abra [index.html](index.html) em um navegador atualizado. Para reproduzir o acesso por HTTP, execute o comando na raiz deste repositório com Python 3 instalado.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Acesse [o servidor local](http://127.0.0.1:8000/). No Windows, também é possível usar `py` no lugar de `python`. Encerre com `Ctrl+C`.

O projeto usa caminhos relativos e pode ser servido pela raiz do repositório no GitHub Pages, sem etapa de compilação.

O tema é salvo em `localStorage` quando disponível. Em `file://`, o navegador pode separar essa preferência por arquivo. Via HTTP, a busca e o filtro também aparecem na URL do catálogo.

## Organização

| Caminho | Conteúdo |
| --- | --- |
| [index.html](index.html) | Catálogo e links das atividades |
| [atividades/](atividades/) | Uma página por demonstração |
| [css/](css/) | Variáveis de tema, catálogo e estilos didáticos |
| [js/](js/) | Tema, busca e scripts das atividades |
| [assets/](assets/) | Ícones e ilustrações em SVG |
| [docs/screenshots/](docs/screenshots/) | Capturas reais no Chromium |

## Do exercício à versão atual

- **Em aula**, os exercícios exploraram elementos HTML, propriedades CSS, alterações no DOM, condicionais, laços, funções e leitura de JSON.
- **Na revisão**, foram corrigidos rótulos e IDs, um retorno ausente na soma e referências a callbacks inexistentes. Os exemplos de laços preservam `for`, `for…in` e `for…of`. Os resultados aparecem na página.
- **Na reorganização**, entraram o catálogo, a busca, os temas, as ilustrações, a navegação e os controles para variar os exemplos. O convite passou a aceitar os dois desfechos. A visualização dos dados é local e usa exemplos fictícios.

Os formulários não enviam informações a um servidor. O registro de operador é uma simulação sem autenticação. Os quatro ativos ficam em um bloco `application/json` no [HTML da atividade](atividades/json.html) e são interpretados por [JSON.parse](js/json.js).

**Autoria dos trabalhos acadêmicos** · [Gabriel Santoni Espindola](https://github.com/GabbeSant)
