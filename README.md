# 🪐 Órbita — Estúdio Digital & Design System

> Experiências digitais vivas, identidades com gravidade e sistemas de design de alta precisão.

[![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-c7ff35?style=for-the-badge&logo=github)](https://gui-lops.github.io/orbita-studio/)
[![Flask](https://img.shields.io/badge/Flask-3.1.0-8f73ff?style=for-the-badge&logo=flask)](https://palletsprojects.com/p/flask/)
[![CSS3](https://img.shields.io/badge/CSS3-Modern%20Motion-10111b?style=for-the-badge&logo=css3)](static/css/style.css)

---

## ✦ Visão Geral do Projeto

**Órbita** é a presença digital de um estúdio de design e produto digital independente. O projeto une:
- **Identidade Visual Brutalista-Editorial**: Alto contraste, tipografia com forte presença visual e acentos cósmicos luminescentes.
- **Carrossel Marquee Infinito**: Fluxo contínuo sem cortes ou quebras, sincronizado via animação linear CSS.
- **Design System Completo**: Documentação ao vivo de cores, tokens, espécimes tipográficos, físicas de motion e biblioteca de componentes reutilizáveis.
- **Física de Cursor & Scroll Reveal**: Efeito luminescente que segue o mouse e transições de entrada acionadas por IntersectionObserver.

---

## 🎨 Design System & Tokens

Acesse a documentação completa do Design System em:
- **Ao vivo no GitHub Pages:** [`/design-system.html`](https://gui-lops.github.io/orbita-studio/design-system.html)
- **Localmente no Flask:** `http://127.0.0.1:5000/design-system`

### Tokens Cromáticos Principais:
| Token | Cor | HEX | Uso |
|---|---|---|---|
| `--paper` | ![#f1f0eb](https://via.placeholder.com/15/f1f0eb/000000?text=+) | `#f1f0eb` | Fundo principal tátil off-white |
| `--ink` | ![#10111b](https://via.placeholder.com/15/10111b/000000?text=+) | `#10111b` | Preto profundo tipográfico e fundos escuros |
| `--acid` | ![#c7ff35](https://via.placeholder.com/15/c7ff35/000000?text=+) | `#c7ff35` | Verde-limão neon para acentos e CTAs |
| `--violet` | ![#8f73ff](https://via.placeholder.com/15/8f73ff/000000?text=+) | `#8f73ff` | Violeta elétrico cósmico para manifestos |
| `--muted` | ![#74757e](https://via.placeholder.com/15/74757e/000000?text=+) | `#74757e` | Cinza neutro para metadados e legendas |
| `--line` | ![rgba(16,17,27,0.16)](https://via.placeholder.com/15/dcdad4/000000?text=+) | `rgba(16, 17, 27, .16)` | Bordas e divisores estruturais |

### Tipografia:
- **Display & Textos Primários:** `Manrope` (Weights: 400 a 800)
- **Marcações Técnicas & Código:** `DM Mono` (Weights: 400, 500)
- **Ênfase Editorial:** `Georgia Italic` (tags `<em>`)

---

## 📁 Estrutura de Arquivos

```bash
├── app.py                  # Servidor local em Flask
├── requirements.txt        # Dependências Python (Flask)
├── index.html              # Landing page principal (GitHub Pages)
├── design-system.html      # Página do Design System (GitHub Pages)
├── templates/              # Templates Jinja2 para desenvolvimento local
│   ├── index.html
│   └── design_system.html
├── static/
│   ├── css/
│   │   └── style.css       # Design tokens, motion e estilos responsivos
│   └── js/
│       └── main.js         # Scroll reveals, cursor glow e interações do DS
├── .gitignore              # Ignora arquivos temporários e caches
└── README.md               # Documentação do projeto
```

---

## 🚀 Como Executar Localmente (Flask)

1. Clone o repositório:
```bash
git clone https://github.com/Gui-Lops/orbita-studio.git
cd orbita-studio
```

2. Instale as dependências:
```bash
pip install -r requirements.txt
```

3. Inicie o servidor:
```bash
python app.py
```

4. Acesse no navegador:
* Landing Page: `http://127.0.0.1:5000/`
* Design System: `http://127.0.0.1:5000/design-system`

---

## 🌐 Publicação no GitHub Pages

Para ativar o GitHub Pages neste repositório:
1. Acesse o repositório no GitHub: `https://github.com/Gui-Lops/orbita-studio/settings/pages`
2. Em **Build and deployment** > **Source**, selecione **Deploy from a branch**.
3. Em **Branch**, escolha `main` (ou `master`) e a pasta `/(root)`.
4. Clique em **Save**. O site estará disponível em instantes!

---

*Desenvolvido por **Guilherme Lopes** ([@Gui-Lops](https://github.com/Gui-Lops))*
