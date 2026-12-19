/*
  IT HAS JUST OCCURRED TO ME THAT SOMEONE MIGHT READ THIS FILE

  BE NICE TO ME

  THE EYES OF TEXAS ARE UPON YOU
*/
import "dotenv/config";
import * as _ from "../../src/index.js";
import { ButtonStyles, Components, EmbedContainerBuilder } from "../../src/index.js";
import express from "express";

const env = process.env as any;
const app = express();
const PORT = 5173;
const APP_URL = process.env.URL || `http://localhost:${PORT}`

app.use(express.json());

let history: DuckyRadioTrack[] = [];

interface DuckyRadioTrack { id: string; album: string; artist: string; genres: string[] | null; imageUrl: string; lastPlayedTimestamp: number; title: string; total_plays: number; trackUrl: string; };

setInterval(async () => {
  const res = await fetch(env.DEV_API_URL);
  if (res.ok) {
    try {
      const tracks: Record<string, DuckyRadioTrack> = await res.json();
      history = Object.values(tracks).sort((a, b) => b.total_plays - a.total_plays).slice(0, 3);
    } catch (e) { }
  }
}, 1e3);

function buildContainer(): _.EmbedContainerBuilder {
  const container = new _.EmbedContainerBuilder();

  container.addThumbnailAccessorySection("## Ducky Radio\n-# Most popular tracks", new URL("https://files.ducky.wiki/share/public_assets/ducky/icons/radio.webp"), _.ThumbnailSizes.MEDIUM)

  container.addSeparator(_.SeparatorSpacings.LARGE, false);

  container.addCollapsible(history.map((track, i) => {
    const title = decodeURIComponent(track.title);
    const artist = decodeURIComponent(track.artist);
    const album = decodeURIComponent(track.album);

    return Components.collapsibleItem(`${i+1}. ${title} – ${artist}`, [Components.thumbnailAccessorySection(`### ${track?.album ? title : `${title} – ${artist}`}\n${track?.album ? `${artist} - *${album}*` : ""}\n> -# Last played <t:${Math.floor(track.lastPlayedTimestamp / 1000)}:R> | **${track.total_plays.toLocaleString()} Total Play${track.total_plays === 1 ? "" : "s"}**\n> -# [View Track](${track.trackUrl})`, new URL(track?.imageUrl || "https://files.ducky.wiki/share/public_assets/ducky/icons/radio.webp"))]);
  }))

  container.addOverflowMenuAccessorySection("-# Ducky Radio", [
    Components.overflowMenuGroup([
      Components.linkMenuActionItem("Ducky Radio Source Code", "https://ducky.wiki/travel/github/radio", "Enter the Microsloppy World of GitHub", {name: "💿"}),
      Components.linkMenuActionItem("Made by Ducky", "https://ducky.wiki", "Close enough to a mad scientist to raise eyebrows...", {name: "🦆"}),
    ], "About Ducky Radio")
  ])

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
