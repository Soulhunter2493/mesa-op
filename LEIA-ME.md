# Mesa · Overlay de Ordem Paranormal

Site com o card de cada personagem (retrato, PV, PD, PV temporários, pavor e condições).
Os jogadores atualizam a própria ficha pelo **painel**, sem login, e o **overlay** vai no OBS por cima da câmera ou da cena.

## Arquivos
| Arquivo | Para quê |
|---|---|
| `index.html` | o site inteiro (início, painéis e overlays) |
| `config.js` | a configuração do Firebase (você preenche no passo 3) |
| `personagens.js` | a lista de personagens: nome, nível, PV/PD máximos, cor, artes |
| `img/` | os retratos |
| `regras-firebase.json` | as regras do banco (passo 2) |

Sem o `config.js` preenchido, o site funciona em **modo demonstração**: dá para testar, mas os valores ficam só no seu navegador.

## Passo 1 · Criar o projeto no Firebase (grátis)
1. Entre em https://console.firebase.google.com com uma conta Google.
2. **Adicionar projeto** → dê um nome (ex.: `mesa-op`) → pode desligar o Google Analytics → **Criar projeto**.

## Passo 2 · Criar o banco de dados
1. No menu da esquerda: **Criação** (Build) → **Realtime Database** → **Criar banco de dados**.
2. Local: o padrão (Estados Unidos) serve. Modo: **bloqueado** → **Ativar**.
3. Abra a aba **Regras**, apague o que estiver lá, cole o conteúdo de `regras-firebase.json` e clique em **Publicar**.
   - Isso deixa qualquer pessoa com o link ler e editar as fichas da mesa (e só elas). Entre amigos, é o que queremos.

## Passo 3 · Ligar o site ao banco
1. Engrenagem ao lado de "Visão geral do projeto" → **Configurações do projeto**.
2. Em **Seus apps**, clique no ícone **</>** (Web) → dê um apelido → **Registrar app** (não precisa de Hosting).
3. Aparece um bloco `const firebaseConfig = { ... }`. Copie os valores para o `config.js`, campo por campo.
4. Confira se o `databaseURL` está preenchido (algo como `https://mesa-op-default-rtdb.firebaseio.com`). Se não aparecer, copie o endereço do topo da página do Realtime Database.

A `apiKey` do Firebase não é senha: ela fica visível no site por natureza. Quem protege o banco são as regras do passo 2.

## Passo 4 · Publicar no GitHub Pages (grátis)
1. Crie uma conta em https://github.com.
2. **New repository** → nome `mesa-op` → **Public** → **Create repository**.
3. Clique em **uploading an existing file** e arraste **todos os arquivos e a pasta `img`** → **Commit changes**.
4. **Settings** → **Pages** → em *Branch*, escolha `main` e `/ (root)` → **Save**.
5. Em 1 ou 2 minutos o site fica em `https://SEU-USUARIO.github.io/mesa-op/`.

Para atualizar depois (personagem novo, arte nova): suba os arquivos de novo no mesmo repositório.

## Links
| Link | Quem usa |
|---|---|
| `.../mesa-op/` | início, com todos os links |
| `.../mesa-op/#p-icaro` | painel do Ícaro (o jogador abre no celular ou no PC) |
| `.../mesa-op/#o-icaro` | overlay do Ícaro (OBS) |
| `.../mesa-op/#equipe` | overlay com todos os personagens (OBS) |

## No OBS
1. **Fontes → + → Navegador**.
2. URL: o link do overlay. Largura **620**, altura **320** (equipe: largura 1300, altura 900).
3. O fundo já é transparente: o card flutua sobre a câmera ou a cena.
4. No Discord: OBS → **Iniciar câmera virtual**; no Discord, **Voz e vídeo → Câmera → OBS Virtual Camera**. Ou transmita a janela do OBS com o **Go Live**.

Se o card não atualizar no OBS, clique com o botão direito na fonte → **Atualizar**.

## Incluir outro personagem
1. Coloque o retrato em `img/` (PNG, JPG ou WEBP; até ~700 px de largura basta).
2. Em `personagens.js`, copie o bloco do Ícaro e troque `id` (sem acento ou espaço), nome, subtítulo, nível, PV/PD máximos, cor e as artes.
3. `enquadramento` e `zoom` ajustam o recorte do retrato.
4. Suba os arquivos no GitHub. O painel fica em `#p-ID` e o overlay em `#o-ID`.

Mudou o PV ou o PD máximo ao subir de nível? O jogador ajusta em **Ficha → Máximos e nível**, no próprio painel.

## Ímpeto e Análise
Os Executores (Arthur, Lázaro) têm a barra de **Ímpeto** no painel e no overlay: 5 espaços, ou 7 a partir do nível 6, quando aparece o botão "Gastar 2 (+1d8)". O Lázaro tem também o botão **Sangria** (5 espaços).
A Analista (Diana) tem os marcadores de **Análise**: a ação dá 2 (3 a partir do nível 6), com máximo de 4 (6 a partir do nível 6).
Para dar a barra a outro personagem, acrescente `recurso: { tipo: "impeto" }` ou `recurso: { tipo: "analise" }` no `personagens.js`.
