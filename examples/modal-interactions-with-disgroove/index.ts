import "dotenv/config";
import Discord, {
  InteractionCallbackType,
  InteractionResponse,
  SeparatorSpacing,
} from "disgroove";
import * as _ from "../../src/index.js";
import { APIModalInteractionResponseCallbackData } from "discord-api-types/v10";

const env = process.env as any;

const client = new Discord.Client(env.DEV_BOT_TOKEN);

async function reply(
  interaction: Discord.Interaction,
  client: Discord.Client,
  payload: Discord.InteractionCallbackData | null,
  ephemeral: boolean = false,
  isComponentsV2: boolean = false,
): Promise<Discord.InteractionCallbackResponse> {
  let data: Discord.InteractionCallbackData | undefined = payload
    ? payload
    : {};
  if (!data?.flags) {
    if (ephemeral) data.flags = data?.flags ? (data.flags + 1) << 6 : 1 << 6;
    if (isComponentsV2)
      data.flags = data?.flags ? (data.flags + 1) << 15 : 1 << 15;
  }
  if (Object.entries(data) === Object.entries({})) data = undefined;

  return await client.rest.request(
    Discord.RESTMethods.Post,
    `/interactions/${interaction.id}/${interaction.token}/callback`,
    {
      json: {
        type: InteractionCallbackType.ChannelMessageWithSource,
        data,
      },
    },
  );
}

async function replyContentOnly(
  interaction: Discord.Interaction,
  client: Discord.Client,
  content: string,
  ephemeral: boolean = false,
) {
  return await reply(interaction, client, { content }, ephemeral);
}

async function showModal(
  interaction: Discord.Interaction,
  client: Discord.Client,
  modal: APIModalInteractionResponseCallbackData | _.ModalBuilder,
) {
  if (modal instanceof _.ModalBuilder) modal = modal.buildModal();

  return await client.rest.request(
    Discord.RESTMethods.Post,
    `/interactions/${interaction.id}/${interaction.token}/callback`,
    {
      json: {
        type: InteractionCallbackType.Modal,
        data: {
          ...(modal as any),
          customId: modal.custom_id,
          flags: 1 << 15,
        },
      },
    },
  );
}

client.once("ready", async () => {
  if (client && client?.application) {
    await client.createGlobalApplicationCommand(client.application.id, {
      name: "example",
      description: "Run through the example",
    });

    console.log(client.user?.username + " logged in :)");
  }
});

client.once("dispatch", e => {
  console.log(e);
})

client.once("interactionCreate", async (interaction) => {
  console.log(interaction.type, interaction)
  if (interaction.type === Discord.InteractionType.Ping) {
    await client.rest.request(
      Discord.RESTMethods.Post,
      `/interactions/${interaction.id}/${interaction.token}/callback`,
      {
        json: {
          type: InteractionCallbackType.Pong
        },
      },
    );
  }
  if (interaction.type === Discord.InteractionType.ApplicationCommand) {
    const container = new _.EmbedContainerBuilder();

    container.addOverflowMenuAccessorySection(
      "Do you want to open the example modal?",
      [
        _.Components.overflowMenuGroup([
          _.Components.dangerMenuActionItem(
            "Yes",
            "open-example-modal",
            "Open the modal. No going back.",
            null,
          ),
        ]),
      ],
    );

    container.addSeparator()

    container.addCollapsible([
      _.Components.collapsibleItem("What is this?", [
        _.Components.textDisplay("This is an example container to test the newly added collapsible and overflow menu components, as well as modals."),
        _.Components.separator()
      ])
    ])

    await reply(
      interaction,
      client,
      { components: [container.buildContainer() as any] },
      true,
      true,
    );
  }

  if (interaction.type === Discord.InteractionType.MessageComponent) {
    console.log(interaction.data, interaction.user?.username)
    if (interaction.data?.customId === "open-example-modal") {
      try {
        const modal = new _.ModalBuilder("Example Modal", "example-modal");
        modal.addTextDisplay(`## Text Display`)
        modal.addTextDisplay(`Text displays in modals. fancy :)`)
        modal.addStringSelect(
          "ding-dong",
          "Which one strikes your fancy?",
          [
            _.Components.selectOption(
              "Christmas Tree",
              "christmas-tree",
              "Don't eat it",
              { name: "🎄" },
            ),
            _.Components.selectOption(
              "Pickle",
              "pickle",
              "Sour! It might also just be a cucumber...",
              { name: "🥒" }
            ),
            _.Components.selectOption(
              "Cat",
              "cat",
              "Meow.",
              { name: "😺" }
            ),
          ],
          "It doesn't make sense. Just pick one!",
        );

        modal.addColorPicker(
          "color",
          "What's your favorite color?",
          "Do ya like blue?",
        );

        modal.addCheckboxGroup(
          "favorite-activity",
          "Which is your favorite activity?",
          [
            _.Components.checkboxOption("Overthrowing Governments", "1"),
            _.Components.checkboxOption("Creating Nuclear Weapons", "2"),
            _.Components.checkboxOption("Using the Water Supply", "3"),
            _.Components.checkboxOption("Consuming Artificial Colors and Flavors", "4"),
          ],
          null,
          1,
          3,
        );

        await showModal(interaction, client, modal);
      } catch (e) {
        await client.createMessage(interaction.channelId || "", {content: "Failed :("})
      }
    }
  }

  if (interaction.type === Discord.InteractionType.ModalSubmit) {
    const fields = interaction.data?.values;

    console.log(fields);
  }
});

client.connect();
