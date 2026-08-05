# Deploy & Handoff — Nótt

Guia de execução do storefront (Shopify Hydrogen) e de entrega para o cliente
via **Shopify Partners**.

---

## 1. Rodar localmente

```bash
npm install
npm run dev        # http://localhost:3000
```

Para **mostrar funcionando** numa demo na sua tela, basta abrir `localhost:3000`.

---

## 2. Fonte de dados (`.env`)

O arquivo `.env` (ignorado pelo Git) controla de onde vêm os produtos. Use o
`.env.example` como base.

- **Demonstração (mock.shop):** deixe `PUBLIC_STORE_DOMAIN` em branco.
- **Loja real (canal Headless):** preencha com o token da Storefront API:

```
SESSION_SECRET="<string aleatória longa>"
PUBLIC_STORE_DOMAIN="nott-9291.myshopify.com"
PUBLIC_STOREFRONT_API_TOKEN="<Public access token do canal Headless>"
PUBLIC_CHECKOUT_DOMAIN="nott-9291.myshopify.com"
```

> Após editar o `.env`, **reinicie** o dev server (ele lê as variáveis no boot).
> Os produtos precisam estar **publicados no canal Headless** para aparecerem.

### Instalar o canal Headless (funciona em loja de dev)
1. Admin → **Settings → Apps and sales channels** → adicione **Headless**.
2. **Create storefront** → aba **Storefront API** → copie o **Public access token**.
3. Cole em `PUBLIC_STOREFRONT_API_TOKEN` e reinicie o dev server.

---

## 3. Compartilhar um preview temporário (túnel)

Para mandar um link a alguém remoto sem hospedar:

```bash
# terminal 1
npm run dev
# terminal 2 (cloudflared instalado)
cloudflared tunnel --url http://localhost:3000
```

Gera uma URL `https://<algo>.trycloudflare.com`. É **efêmero**: cai ao fechar a
máquina/processo e a URL muda. O host do túnel já está liberado em
`vite.config.ts` (`allowedHosts` inclui `.trycloudflare.com`).

**Alternativa (se o `trycloudflare.com` estiver instável):** `localtunnel`.

```bash
npx localtunnel --port 3000
```

Gera `https://<algo>.loca.lt` (host já liberado no `allowedHosts`). Na 1ª visita
pelo navegador ele pede uma senha = o **IP público** da máquina
(veja em `https://loca.lt/mytunnelpassword`).

---

## 4. Entrega ao cliente (Shopify Partners)

A **loja** e o **front** são entregues separadamente:

1. **Construir** a loja como **client transfer store** (não como dev store comum).
2. ⚠️ **Não ative um plano pago você mesmo** — isso quebra a transferência simples
   pelo Dashboard. Quem escolhe o plano é o cliente.
3. **Transferir** a loja pelo Partner/Dev Dashboard → o cliente aceita e
   **seleciona um plano pago**.
4. Entregar o **repositório** do front (`Nott-Web`) — ele é independente da loja
   e conversa com ela via Storefront API.

---

## 5. Hospedagem de produção (Oxygen) — pós-transferência

⚠️ **Oxygen não está disponível em lojas de desenvolvimento** — só após a loja
estar em **plano pago** (passo 4).

Com a loja já paga:
1. Admin → instalar o canal **Hydrogen**.
2. **Create storefront** → **Connect to GitHub** → selecionar `Oh20/Nott-Web` (branch `main`).
3. A Shopify adiciona um workflow `.github/workflows/oxygen-deployment-*.yml` e
   passa a fazer **deploy automático a cada push**, com URL de preview por branch.
4. As env vars da Storefront API são injetadas automaticamente pelo Oxygen.

> Alternativa: o Oxygen é **opcional**. O front pode ser hospedado em outro runtime
> de Workers (ex.: Cloudflare Workers) apontando para o Storefront API — porém o
> cache do Hydrogen assume o Oxygen, exigindo adaptação. Para o caminho limpo,
> use Oxygen.

---

## 6. Segurança

- Nunca comite `.env` (já está no `.gitignore`).
- O **Public access token** da Storefront API é público (vai ao browser), mas
  mantenha-o fora do versionamento mesmo assim.
- Se alguma **chave secreta** (ex.: `shpss_...`) for exposta, **revogue/rotacione**
  no admin da Shopify.
