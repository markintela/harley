# Harley — Historinhas de um ET (app desktop)

App infantil para Windows e Mac. Harley conta histórias de aventura pra criança,
com voz, microfone e cenários — só sobre o universo dele.

## 1. Testar no seu computador (antes de publicar)

Pré-requisito: [Node.js LTS](https://nodejs.org) instalado.

```bash
cd harley-desktop
npm install
npm start
```

Na primeira abertura, o app vai pedir sua **chave da API da Anthropic**
(crie gratuitamente em https://console.anthropic.com/settings/keys — o uso é
cobrado conforme os preços da API da Claude, não tem custo do app em si).
A chave fica salva só no seu computador, nunca é enviada a lugar nenhum além
da própria Anthropic.

## 2. Colocar no GitHub

```bash
git init
git add .
git commit -m "Primeira versão do Harley"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Abra o `package.json` e troque `SEU-USUARIO/SEU-REPOSITORIO` pelo endereço real
do seu repositório (no campo `"repository"`).

## 3. Gerar a release para Windows e Mac automaticamente

Esse projeto já vem com um workflow do GitHub Actions
(`.github/workflows/release.yml`) configurado. Ele builda pra Windows e Mac
automaticamente e sobe os instaladores direto na aba **Releases** do seu
repositório — sem precisar configurar nenhum token manualmente (o
`GITHUB_TOKEN` já é fornecido pelo próprio GitHub Actions).

Pra disparar, é só criar e enviar uma tag de versão:

```bash
git tag v1.0.0
git push origin v1.0.0
```

Em alguns minutos, acesse a aba **Actions** do repositório pra acompanhar o
build. Quando terminar, os arquivos aparecem em **Releases**:

- **Windows:** instalador `.exe` (NSIS) e também uma versão `portable`.
- **Mac:** arquivo `.dmg` e `.zip`.

## 4. Importante sobre assinatura digital (não tem custo, mas gera um aviso)

Como o app não é assinado digitalmente (isso exigiria uma conta paga da Apple
Developer e um certificado de assinatura da Microsoft), o sistema operacional
vai mostrar um aviso na primeira abertura:

- **Windows:** o SmartScreen avisa "Windows protegeu seu PC" → clique em
  "Mais informações" → "Executar assim mesmo".
- **Mac:** o Gatekeeper avisa que é de "desenvolvedor não identificado" →
  clique com o botão direito no app → "Abrir" → confirme.

Isso é só um aviso, não impede o uso — é assim para qualquer app não assinado.

## 5. Estrutura do projeto

```
harley-desktop/
├── main.js              # processo principal do Electron
├── preload.js            # ponte segura entre app e front-end
├── index.html             # toda a interface, histórias e chamada à Claude
├── package.json           # configuração do electron-builder (Win + Mac)
├── assets/icon.png        # ícone do app (o Harley!)
└── .github/workflows/release.yml   # build e release automáticos
```

## 6. Próximos passos possíveis

- Trocar o SVG do cenário/personagens por versões mais elaboradas.
- Adicionar os outros bichos (macaco, sapo, rã, cobra, jacaré, vaca) como
  novas histórias, cada um com seu próprio cenário.
- Assinar digitalmente os instaladores, se quiser remover os avisos do
  sistema operacional (isso tem custo — certificados pagos).
