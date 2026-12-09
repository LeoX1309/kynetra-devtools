# Kynetra DevTools

Site institucional estático em inglês para uma marca independente de ferramentas de desenvolvimento de jogos. O projeto usa HTML, CSS e JavaScript puro e pode ser servido diretamente por GitHub Pages ou Cloudflare Pages.

## Executar localmente

Abra `index.html` no navegador ou inicie um servidor HTTP para reproduzir o ambiente de publicação. Com Python 3 instalado, execute na pasta que contém `index.html`:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Acesse [http://127.0.0.1:8000/](http://127.0.0.1:8000/) e interrompa o servidor com `Ctrl+C`. No Windows, também é possível usar `py` no lugar de `python`. A seção de suporte pode ser aberta pela navegação ou diretamente em `support.html`.

## Configurar o contato e os links

Edite [`assets/js/config.js`](assets/js/config.js). Os valores desse arquivo são públicos.

| Campo | Como preencher |
| --- | --- |
| `businessEmail` | **Preencha antes de publicar.** Informe o endereço comercial completo, com uma caixa de entrada que você acompanha. O site cria o link `mailto:` automaticamente. |
| `documentationUrl` | Opcional. Informe a URL HTTPS completa da documentação quando ela estiver disponível. |
| `publisherUrl` | Opcional. Informe a URL HTTPS completa do perfil oficial da marca na Unity Asset Store quando ele estiver disponível. O link aparece no rodapé. |

Com o e-mail vazio, a página de suporte informa que o contato está indisponível. Links opcionais ficam ocultos até a configuração. Antes de publicar, clique no endereço exibido, confira o destinatário no aplicativo de e-mail e abra os links opcionais que você preencheu.

## Adicionar um produto

1. Em [`index.html`](index.html), localize a seção `#products`.
2. Duplique um bloco completo `<article class="product-card">` dentro de `.product-grid`.
3. Atualize título, descrição, status e ilustração do novo card. O status é texto editável no elemento `.status`.
4. Use os destinos oficiais quando adicionar links de documentação ou aquisição. Confira também se alguma resposta do FAQ precisa refletir o lançamento.

Os cards são HTML e aparecem na ordem em que foram inseridos.

## Substituir o logotipo

Substitua [`assets/images/logo.svg`](assets/images/logo.svg) e [`assets/images/favicon.svg`](assets/images/favicon.svg) mantendo os nomes. O primeiro é usado no cabeçalho, destaque da página inicial e rodapé. O segundo aparece na aba do navegador. Confira a leitura da marca em tamanho pequeno e prefira um `viewBox` quadrado para preservar o enquadramento atual.

## Publicar gratuitamente no GitHub Pages

1. Crie um repositório **público** no GitHub e confirme que existe um branch `main`.
2. Envie o conteúdo de `kynetra-devtools/` para a **raiz do repositório**, incluindo `.nojekyll`. Ao concluir, `index.html`, `support.html` e `assets/` devem estar diretamente na raiz.
3. Abra **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**, escolha **main** e **/ (root)** e salve.
4. Aguarde a publicação e abra o endereço exibido em **Settings → Pages**. Teste a página de suporte e os links para Products e About nesse endereço.
5. Quando a URL pública estiver definida, adicione a URL absoluta de cada página a `og:url` no respectivo `<head>`. Se preparar uma imagem de compartilhamento, adicione `og:image` com a URL HTTPS absoluta do arquivo. Título, descrição, idioma e tipo de página já estão preenchidos nos metadados Open Graph.

[Documentação oficial do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### Cloudflare Pages

Para publicação via Git, conecte o mesmo repositório ao Cloudflare Pages. Selecione o branch `main`, use `exit 0` como comando de build e escolha `.` como diretório de saída quando `index.html` estiver na raiz. Preserve os caminhos relativos para servir as duas páginas e seus arquivos em qualquer subdiretório.

[Documentação oficial de HTML estático no Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)

## Atualizar o site

- Edite `index.html` para conteúdo institucional e produtos, e `support.html` para suporte e FAQ.
- Atualize cabeçalho e rodapé nas duas páginas se alterar a navegação. Mantenha títulos, descrições e metadados de cada página em seu próprio `<head>`.
- Ajuste cores e dimensões em `assets/css/style.css` e altere dados de contato em `assets/js/config.js`. O ano do rodapé é calculado pelo navegador.
- Confira a navegação em uma janela estreita, teste os links e o FAQ pelo teclado e verifique o Console do navegador antes de enviar as alterações ao branch publicado.
