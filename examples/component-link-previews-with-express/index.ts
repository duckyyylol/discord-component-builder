/*
  IT HAS JUST OCCURRED TO ME THAT SOMEONE MIGHT READ THIS FILE

  BE NICE TO ME

  THE EYES OF TEXAS ARE UPON YOU
*/
import "dotenv/config";
import { ButtonStyles, Components, EmbedContainerBuilder } from "../../src/index.js";
import express from "express";

const env = process.env as any;
const app = express();
const PORT = 5173;
const APP_URL = process.env.URL || `http://localhost:${PORT}`

app.use(express.json());


function buildContainer(): EmbedContainerBuilder {
  const container = new EmbedContainerBuilder().setAccentColor(0x7289DA);

  container.addTextDisplay(`Hello World!`).addActionRow([
    Components.button(ButtonStyles.LINK, {
      label: "Google It!",
      url: "https://google.com"
    }),
    Components.overflowMenu([
      Components.overflowMenuGroup([
        Components.linkMenuActionItem("duckyyylol/discord-component-builder", "https://github.com/duckyyylol/discord-component-builder", "Source Code", { name: "📁" }),
        Components.linkMenuActionItem("Example Snippet", "https://github.com/duckyyylol/discord-component-builder/blob/main/examples/component-link-previews-with-express/index.ts"),
      ])
    ])
  ]);

  return container;
}

app.get("/webhook", async (req, res) => {
  const container = buildContainer();

  await container.sendToWebhook(env.DEV_WEBHOOK_URL);

  res.send(container.buildContainer());
})

app.get('/meta', async (req, res) => {
  const container = buildContainer();
  res.send(container.buildLinkPreviewEmbed());
});

app.get("/", async (req, res) => {
  let metadata: any | null = await fetch(`${APP_URL}/meta`);
  try {
    if (!metadata.ok) metadata = null;
    if (metadata) metadata = await metadata.json();
  } catch (e) {
    metadata = null;
  }

  res.send(`
    <html>
      <head>
          <link rel="discord:component-embed" type="application/json" href="${APP_URL}/meta"/>
      </head>
      <body>
        <code>${metadata ? JSON.stringify(metadata, null, 2) : "Failed to fetch metadata"}</code>
      </body>
    </html>
  `)
});

app.listen(PORT, (err) => {
  err ? console.log("Failed to start webserver") : console.log(`Webserver running at ${APP_URL}`)
});
