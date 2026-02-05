# Documentação Humanizada do Projeto GaraHerb

Olá! Bem-vindo à documentação do projeto **GaraHerb**. Este documento foi criado para explicar, de forma simples e direta, como cada pedacinho deste site foi pensado e construído. A ideia é que você entenda não apenas *o que* está no código, mas *por que* ele está lá.

## 1. Visão Geral

O objetivo deste site é apresentar o suplemento natural **GaraHerb** de uma forma premium, confiável e focada em conversão. Utilizamos uma estética moderna, com cores vibrantes (Amarelo, Laranja, Preto e Branco) e uma tipografia limpa para garantir leitura fácil e impacto visual.

---

## 2. Estrutura das Seções

Aqui detalho cada seção que você encontra ao rolar a página:

### 🔥 Hero (O Início Impactante)
**O que é:** É a primeira coisa que o usuário vê.
**Como foi feita:**
- Criamos um fundo escuro com degradê agressivo para destacar o produto.
- Usamos um layout de duas colunas: texto persuasivo e CTA à esquerda, imagem glorificada do produto à direita.
- **Destaque:** O efeito de "raio" e o brilho atrás do pote dão uma sensação de energia instantânea.

### 🛡️ Trustbar (Barra de Confiança)
**O que é:** Uma faixa amarela logo abaixo do Hero.
**Objetivo:** Quebrar objeções imediatamente. Mostramos ícones de "Pagamento Seguro", "Garantia" e "Fórmula Natural" para acalmar a ansiedade de compra do visitante.

### 💰 Pricing & Offer (Ofertas)
**O que é:** Onde a mágica (venda) acontece.
**Design:**
- **Cartões:** Desenhamos 3 cartões (Starter, Best Seller, Standard).
- **Psicologia:** O cartão do meio ("Best Seller") é maior, tem cores mais quentes e bordas mais grossas para atrair o clique instintivamente.
- **Detalhes:** Adicionamos etiquetas de "VIP BONUS" para agregar valor e justificar a escolha do pacote maior.

### 🧪 Formula (A Ciência)
**O que é:** Explicação do "porquê funciona".
**Visual:** Fundo preto profundo para passar seriedade e tecnologia. O texto é claro, focado em "Alta Performance", sem "cientificês" complicado.

### 🌿 Ingredients (Transparência)
**O que é:** Lista dos componentes do produto.
**Toque Especial:** Cada ingrediente tem um "card" próprio com o ícone flutuando no topo. Isso dá uma quebra no ritmo de leitura e convida o usuário a passar o mouse (efeito hover) para interagir.

### ⚡ Hero Proof (Prova Visual)
**O que é:** Uma seção de reforço de autoridade.
**Design:** Usa um fundo escuro com uma grade sutil (grid) para parecer tecnológico. A imagem e os textos reforçam que a fórmula é aprovada e eficaz.

### 💬 Testimonials (Prova Social)
**O que é:** Histórias de sucesso.
**Humanização:** Usamos fotos grandes e citações em itálico para parecer algo pessoal e real. O design limpo e branco transmite honestidade.

### ❓ FAQ (Perguntas Frequentes)
**O que é:** Tira-dúvidas final.
**Funcionalidade:** Usamos o elemento nativo `<details>` do HTML para criar o efeito de "sanfona" (abre e fecha). É leve, acessível e funciona em qualquer dispositivo sem precisar de scripts pesados.

### 🦶 Footer (Rodapé)
**O que é:** Encerramento e Legalidade.
**Estrutura:** Links institucionais, avisos legais obrigatórios (FDA disclaimer) e copyright. É a parte "séria" que garante que a empresa existe e segue normas.

---

## 3. Funcionalidades Técnicas (O Motor)

### ✨ Animações "Reveal"
**Como funciona:**
Você deve ter notado que as seções "aparecem" suavemente enquanto você rola a página.
- Criamos uma classe CSS chamada `.reveal` que deixa o elemento invisível e um pouco deslocado para baixo.
- Um pequeno script em **JavaScript (`main.js`)** fica vigiando o "scroll" do mouse.
- Quando a seção entra na tela, o script adiciona a classe `.active`, que traz o elemento para sua posição original restaurando a opacidade. Simples e elegante.

### 📱 Responsividade
**O que é:** O site se adapta a celulares, tablets e computadores.
**Técnica:** Usamos `CSS Grid` e `Flexbox` extensivamente. Em telas grandes, as coisas ficam lado a lado. Em telas pequenas, elas se empilham verticalmente automaticamente.

---

## 4. Como Dar Manutenção

- **Trocar Textos:** Basta ir no arquivo `index.html` e alterar o conteúdo dentro das tags.
- **Mudar Cores:** As cores principais estão definidas no CSS. Procure por referências como `#FFD600` (Amarelo) ou `#FF4D00` (Laranja) nos arquivos da pasta `css/`.
- **Imagens:** Todas ficam na pasta `assests/` ou `icons/`. Mantenha os nomes e formatos para não quebrar o layout.

Espero que esta documentação ajude você a cuidar e evoluir este projeto com o mesmo carinho com que ele foi criado! 🚀
