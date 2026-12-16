# apple-world-imagens

Banco de imagens do catálogo Apple World | Janelinha dos Trampos.

## Conteúdo

- `imagens/`: 112 imagens Apple e 135 imagens Android (247 arquivos WebP no total).
- `imagens.json`: índice consumido dinamicamente pelo site. `arquivos` mantém as entradas Apple e inclui entradas compatíveis por modelo/cor para Android; `android` preserva o índice detalhado de modelos, aliases e 220 variantes Android.
- `resolver-android.mjs`: resolvedor exato para o índice Android, com RAM, armazenamento e rede 4G/5G. Use `resolverImagem(indice.android, ...)`; os caminhos retornados são relativos à raiz do repositório.

O catálogo do site continua buscando `imagens.json` em `main` e construindo URLs em `imagens/`. As imagens Android foram adicionadas a essa pasta para manter compatibilidade com o resolvedor atual. As entradas `arquivos` por alias permitem que o site atual associe o visual por modelo/cor sem alterações no código. As 220 variantes detalhadas permanecem no bloco `android` para validação e consultas futuras.

Para incluir novas imagens Android, preserve os nomes dos arquivos, atualize `android.models`, `android.model_aliases` e `android.variants`, valide todos os caminhos e acrescente as entradas compatíveis em `arquivos`. `total_imagens` e `aprovadas` representam os arquivos físicos únicos, não as linhas de alias do índice.
