# Playlist Lab — Curso Autoinstrucional (Tema: Criar playlist temática)

## URL do repositório
[(https://github.com/Pimentazx/spotify-playlist)]

## URL pública (deploy)
[COLOQUE_AQUI_A_URL_PÚBLICA]

---

## Processo criativo
Planejei a jornada do usuário de forma simples e direta: chegada → tutorial rápido → exercícios práticos. Priorizei legibilidade, listas curtas e chamadas para ação claras. As perguntas dos exercícios são objetivas, testam os conceitos essenciais de front-end e oferecem feedback imediato.

## Decisões técnicas
- HTML semântico + CSS puro (variáveis e BEM).
- JavaScript puro (sem frameworks) para demonstrar manipulação do DOM e persistência em `localStorage`.
- Estrutura multi-página (rotas estáticas) para atender requisito de navegação.
- Paleta de cores exigida aplicada via CSS variables.

## Uso de IA
Usei IA principalmente para agilizar a criação do conteúdo do curso. Pedi ajuda na elaboração das perguntas e na formatação do feedback, garantindo que fossem claras e objetivas. Também utilizei o autocomplete do GitHub Copilot para acelerar a escrita do código, mantendo boas práticas e consistência no projeto.

## Desafios
- Persistência de estado e botões dos exercícios: Garantir que o progresso fosse mantido mesmo após recarregar a página, incluindo desativar botões quando o usuário acertava ou esgotava tentativas. Solução: salvei attemptsUsed, attemptsLeft e status no localStorage e atualizei os botões e feedbacks ao carregar a página.
- UI acessível e responsiva: Usei <fieldset>/<legend> e aria-live para feedback imediato, garantindo clareza e acessibilidade.

## Como rodar localmente
1. Clonar repositorio
```bash
git clone <repo-url>
cd spotify-playlist-course

2. Abrir index.html no navegador
