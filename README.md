# Landing Page — Representação Comercial

Projeto criado para aprendizado usando **HTML, CSS e JavaScript puros**, com paleta em **azul, preto e branco**.

## Como abrir no navegador

1. Abra a pasta `D:\projetos\landing-representante`.
2. Dê um clique duplo no arquivo `index.html`.
3. O site abrirá direto no seu navegador — não precisa instalar nada!

## Estrutura dos arquivos

- `index.html`: textos, seções (Início, Sobre, Empresas, Conquistas, Depoimentos, Contato) e estrutura da página.
- `style.css`: cores, fontes, espaçamentos, efeitos de hover e adaptação para celular.
- `script.js`: menu mobile, ano automático no rodapé, animação dos números e validação do formulário.

## Como personalizar com os dados do seu pai

1. **Nome, história e conquistas**: edite os textos dentro de `index.html`.
2. **Empresas representadas**: altere os blocos `<article class="brand-card">` em `index.html`.
3. **WhatsApp e e-mail**: procure por `5511999999999` e `carlos.mendes@exemplo.com.br` em `index.html` e substitua pelos dados reais.
4. **Foto real**: crie uma pasta `assets` aqui dentro, coloque a foto como `foto-perfil.jpg` e troque o `<span>CM</span>` dentro de `.profile-avatar` por:
   ```html
   <img src="assets/foto-perfil.jpg" alt="Nome do seu pai" />
   ```
5. **Cores**: mude as variáveis no topo de `style.css` dentro de `:root { ... }`.
