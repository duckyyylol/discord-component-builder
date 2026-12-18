# Discord Component Builder
Easily build JSON payloads for Discord webhooks/link preview embeds using Components V2!

### Supports all layout-style components\*\*:
> - [Text Display](https://docs.discord.com/developers/components/reference#text-display)
> - [Section](https://docs.discord.com/developers/components/reference#section) (w/ all accessory types)
> - [Media Gallery](https://docs.discord.com/developers/components/reference#media-gallery)
> - [File](https://docs.discord.com/developers/components/reference#file)
> - [Button](https://docs.discord.com/developers/components/reference#button)
> - [Separator](https://docs.discord.com/developers/components/reference#separator)
> - [Action Row](https://docs.discord.com/developers/components/reference#action-row)
> - [Overflow Menu](https://docs.discord.com/developers/components/reference#overflow-menu) + [Menu Action Item](https://docs.discord.com/developers/components/reference#menu-action-item) **Added December 17 2026**
> - [Collapsible](https://docs.discord.com/developers/components/reference#collapsible) **Added December 17 2026**

Originally built for [component link preview embeds](https://docs.discord.com/developers/link-previews/component-embeds)

\*\*I will probably add more non-layout components, such as selects and modals, as time goes on and the need for them arises. I maintain this package mostly for my own personal use, though **issues and pull requests are welcome. Just keep your AI away from my repo, please.**

## Installation & First Time Use
Install the package from NPM
```shell
npm install discord-component-builder
```

Example Snippet
```ts
import { EmbedContainerBuilder, Components, ButtonStyles } from "discord-component-builder";

// Create the container and set the accent color to beautiful blurple
const container = new EmbedContainerBuilder().setAccentColor(0x7289da);

// Add on a text display component and a link button to the container
container.addTextDisplay(`Hello World!`).addActionRow([
  Components.button(ButtonStyles.LINK, { 
    label: "Google It!", 
    url: "https://google.com" 
  })
]);

// Obtain a JSON payload for a link preview embed
const linkPreviewPayload = container.buildLinkPreviewEmbed();

// or unwrap the container to isolate the child components
const unwrapped = container.getComponents();

// Alternatively, send the container directly via webhook
await container.sendToWebhook("WEBHOOK URL");
```

#### Made by @duckyyylol
[![GitHub](https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)](https://ducky.wiki/travel/github) [![Discord](https://img.shields.io/badge/Discord-%235865F2.svg?style=for-the-badge&logo=discord&logoColor=white)](https://ducky.wiki/travel/discord) [![ducky](https://files.ducky.wiki/share/public_assets/ducky/DuckyBadge.svg)](https://ducky.wiki) [![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/Q1I122WYHF)
