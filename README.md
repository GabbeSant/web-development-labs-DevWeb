# Web Development Labs

Um laboratório de **HTML, CSS e JavaScript** do curso de Análise e Desenvolvimento de Sistemas da Faculdade SENAI. O [Modo legado](legado/index.html) reúne **22 exercícios** que escrevi em aula, sem usar IA. Na [versão atual](index.html), reorganizei esse material em **12 atividades** com apoio de IA.

![Catálogo com filtros de tecnologia, busca e três atividades em destaque](docs/screenshots/catalogo.png)

[Ver Flexbox em execução](docs/screenshots/flexbox.png) · [Ver o catálogo no celular em tema escuro](docs/screenshots/catalogo-escuro.png)

## Como explorar

No [catálogo](index.html), filtre pela tecnologia principal ou pesquise por um conceito, como `callback` ou `box-sizing`. A busca ignora acentos. Cada página dá acesso à próxima atividade da mesma tecnologia e ao catálogo.

Para comparar as duas etapas, abra [Laços e funções · versão 1](legado/lacos-inicial.html). O script para ao chamar `funcSucesso`. Veja onde isso acontece na aba **JS**, abra a [segunda tentativa](legado/lacos-completo.html) e selecione **Versão atual** para testar os dois resultados do callback.

| Área | Atividade atual | Experimento | Exercícios de aula |
| --- | --- | --- | --- |
| HTML | [Estrutura e texto](atividades/texto.html) | Ative as etiquetas de uma página institucional fictícia. | [Primeira página](legado/primeira-pagina.html) · [Formatação](legado/formatacao.html) · [Empresa ADS](legado/empresa-ads.html) |
| HTML | [Imagens e links](atividades/midia.html) | Altere o tamanho da imagem e observe quando o navegador muda a fonte. | [Imagens e links](legado/imagens-links.html) · [Vídeos](legado/videos.html) |
| HTML | [Tabelas](atividades/tabelas.html) | Compare cabeçalhos verticais e horizontais, `rowspan` e `colspan`. | [Tabelas](legado/tabelas.html) |
| HTML | [Formulários](atividades/formularios.html) | Teste controles nativos e confira os dados antes de limpar. | [Controles de formulário](legado/formularios.html) |
| CSS | [Seletores e cascata](atividades/seletores.html) | Localize elementos no DOM e teste a prioridade das regras. | [Primeiros estilos](legado/primeiro-css.html) · [Seletores](legado/seletores.html) |
| CSS | [Cores e fundos](atividades/cores.html) | Converta uma cor, ajuste a opacidade e repita um padrão. | [Formatos de cor](legado/cores.html) · [Planos de fundo](legado/fundos.html) |
| CSS | [Box model e bordas](atividades/box-model.html) | Meça a caixa e compare `inline`, `inline-block` e `block`. | [Bordas](legado/bordas.html) · [Box model](legado/box-model.html) · [Display](legado/display.html) |
| CSS | [Flexbox na prática](atividades/flexbox.html) | Edite cinco layouts e inspecione as regras CSS. | [Primeiros layouts](legado/flexbox.html) · [Cinco desafios](legado/desafio-flexbox.html) |
| JavaScript | [Eventos e DOM](atividades/dom.html) | Some números, mude o fundo e percorra as etapas de um convite. | [Introdução](legado/introducao-js.html) · [Convite](legado/convite.html) |
| JavaScript | [Lógica e decisões](atividades/logica.html) | Explore seis desafios de arrays, cálculos e decisões. | [Seis desafios de lógica](legado/logica.html) |
| JavaScript | [Laços e funções](atividades/lacos.html) | Compare três laços, converta temperaturas e teste callbacks. | [Versão 1](legado/lacos-inicial.html) · [Versão 2](legado/lacos-completo.html) |
| JavaScript | [Catálogo de ativos](atividades/json.html) | Leia os dados de quatro ativos e simule o registro de entrada. | [Painel de ativos](legado/json.html) |

Os links da tabela apontam para o código HTML no GitHub. As interações funcionam ao abrir as páginas no navegador.

## Modo legado

![Catálogo dos exercícios escritos em aula](docs/screenshots/legado.png)

Alterne entre **Prévia** e os arquivos da aula para ver o resultado e ler o código. O seletor no topo abre a atividade correspondente na outra versão. Compare, por exemplo, [os primeiros layouts de Flexbox](docs/screenshots/aula-flexbox.png) com [os controles da versão atual](docs/screenshots/flexbox.png).

- **Código de aula** · Mantive as tentativas e os erros da época. Nas cópias para exibição, substituí dados pessoais por exemplos fictícios e retirei comentários pessoais e parâmetros de rastreamento.
- **Prévia** · O visualizador usa dez imagens locais autorizadas. Vídeos e outras mídias remotas aparecem como links ou exemplos locais. Os prompts e alertas usam campos e mensagens na página. Os formulários simulam o envio.
- **Tela pequena** · Quando disponível, desmarque **Ajustar prévia à tela** para ver como o layout da aula se comportava. Essa opção só afeta a prévia.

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
| [legado/](legado/index.html) | Catálogo de aula, prévias, código e imagens locais |
| [css/](css/) | Variáveis de tema, catálogo e estilos didáticos |
| [js/](js/) | Tema, busca e scripts das atividades |
| [assets/](assets/) | Ícones e ilustrações em SVG |
| [docs/screenshots/](docs/screenshots/) | Capturas reais no Chromium |

## Do exercício à versão atual

- **Em aula**, explorei elementos HTML, propriedades CSS, alterações no DOM, condicionais, laços, funções e leitura de JSON. A autoria 100% humana se refere aos exercícios dessa etapa.
- **Na revisão**, foram corrigidos rótulos e IDs, um retorno ausente na soma e referências a callbacks inexistentes. Os exemplos de laços preservam `for`, `for…in` e `for…of`. Os resultados aparecem na página.
- **Na reorganização com apoio de IA**, criei os catálogos, a busca, os temas, as ilustrações, o visualizador e os controles para variar os exemplos. O convite passou a aceitar os dois desfechos na versão atual.

Os formulários não enviam informações a um servidor. O registro de operador é uma simulação sem autenticação. Os quatro ativos ficam em um bloco `application/json` no [HTML da atividade](atividades/json.html) e são interpretados por [JSON.parse](js/json.js).

**Autoria dos trabalhos acadêmicos** · [Gabriel Santoni Espindola](https://github.com/GabbeSant)
