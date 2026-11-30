# Guia Visual do Pintor

Projeto completo da landing page do Guia Visual do Pintor, preparado para hospedagem estática na Vercel.

## Conteúdo

- HTML, CSS e JavaScript sem dependências de instalação ou compilação.
- Layout responsivo com fontes Montserrat hospedadas no próprio projeto.
- Mockup com fundo transparente e imagens de todas as seções.
- Carrossel automático de três amostras do produto, com ampliação das páginas.
- Imagens realistas das seis situações de obra.
- Kit Básico por R$ 9,90 e Kit Premium por R$ 19,90.
- Quatro bônus exclusivos do Premium: checklist de vistoria, modelo de orçamento, lista de materiais e 100 modelos de paredes já pintadas.
- Meta Pixel 4539170902986473, com PageView no carregamento inicial.
- Perguntas frequentes e avisos sobre entrega por WhatsApp e e-mail.

## Estrutura

```
dist/
  index.html
  style.css
  app.js
  fonts.css
  assets/          # Todas as imagens e fontes usadas pelo site
vercel.json       # Configuração para servir dist sem build
```

## Hospedar na Vercel

1. Na Vercel, escolha **Add New > Project** e importe `asfaltando6-byte/guia-do-pintor`.
2. Use a branch `main` e mantenha o Root Directory na raiz do repositório.
3. O arquivo `vercel.json` configura o projeto estático, sem instalação e sem build, com saída em `dist`.
4. Caso algum campo precise ser definido manualmente: Framework Preset **Other**, Output Directory **dist**, Build Command e Install Command vazios.
5. Publique o projeto. Não são necessárias variáveis de ambiente.

Não há dependência da hospedagem ChatGPT Sites para servir a página. Imagens, fontes, CSS e JavaScript estão incluídos no repositório. A biblioteca externa do Meta Pixel é carregada da Meta.

## Visualizar localmente

Com Python instalado, execute na raiz:

```bash
python3 -m http.server 8080 --directory dist
```

Abra `http://localhost:8080`.

## Edição

- Textos, preços, pixel e estrutura: `dist/index.html`.
- Carrossel, imagens das seções, bônus e interações: `dist/app.js`.
- Estilo e responsividade: `dist/style.css`.
- Fontes: `dist/fonts.css` e `dist/assets/`.

## Pendências comerciais

Os links de checkout ainda não foram fornecidos. Por isso, os botões dos planos abrem um aviso informando que o link será disponibilizado em breve. Para ativar as vendas, substitua essa ação pelos links reais de cada plano.

A página informa entrega por WhatsApp e e-mail; o envio real deve ser configurado no checkout ou na plataforma de entrega. Este site estático não envia mensagens nem arquivos por conta própria.

As três páginas mostradas no carrossel são amostras visuais. Os PDFs finais vendidos, o catálogo completo de 100 modelos e a automação de entrega não fazem parte do código da landing page.

Após publicar em domínio público, confira o PageView no Gerenciador de Eventos da Meta.
