import { Components } from "./Components.js";
import { APIUnfurledMediaItem, ComponentType, ThumbnailSize } from "discord-api-types/v10";
import { APICollapsibleItem, APIComponentInContainer, APIComponentInMessageActionRow, APIContainerComponent, APIMediaGalleryItem, APIOverflowMenuGroup, RESTPostAPIWebhookWithTokenJSONBody, SeparatorSpacingSize } from "discord-api-types/v9";

export interface MetaData {
  component: APIContainerComponent;
}

export class EmbedContainerBuilder {
  data: MetaData;

  constructor() {
    this.data = {
      component: { type: ComponentType.Container, components: [] },
    };
  }

  private getWebhookPayload(
    username: string = "Component Builder Test",
    avatar_url: string = "https://files.ducky.wiki/share/public_assets/ducky/icons/Ducky_Transparent_Square.png",
  ): RESTPostAPIWebhookWithTokenJSONBody {
    return {
      flags: 1 << 15,
      components: [this.data.component],
      avatar_url,
      username,
    };
  }

  private getData(): MetaData {
    return this.data;
  }

  private getContainer(): APIContainerComponent {
    return this.getData().component;
  }

  /**
   * Add a text display component to the container
   * @param content The content of the text display
   * @returns The current builder
   */
  addTextDisplay(content: string): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [
      ...container.components,
      Components.textDisplay(content),
    ];
    this.data.component = container;

    return this;
  }

  /**
   * Add a link button component to the container
   * @param label The label associated with the button
   * @param button_url The URL the button points to
   * @returns The current builder
   */
  addLinkButton(label: string, url: URL): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [
      ...container.components,
      Components.actionRow([
        Components.linkButton({ label, url: url.toString() })
      ])
    ];
    this.data.component = container;

    return this;
  }

  /**
   * Add a section with link button accessory component to the container
   * @param content The content of the associated text display
   * @param button_label The label associated with the button
   * @param button_url The URL the button points to
   * @returns The current builder
   */
  addLinkButtonAccessorySection(
    content: string,
    button_label: string,
    button_url: URL,
  ): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [
      ...container.components,
      Components.linkButtonAccessorySection(content, button_label, button_url),
    ];
    this.data.component = container;

    return this;
  }

  /**
   * Add a section with thumbnail accessory component to the container
   * @param content The content of the associated text display
   * @param thumbnail_url The image URL of the thumbnail
   * @param thumbnail_size The size of the thumbnail
   * @param spoiler Mark the thumbnail a spoiler?
   * @returns The current builder
   */
  addThumbnailAccessorySection(
    content: string,
    thumbnail_url: URL,
    thumbnail_size: ThumbnailSize = ThumbnailSize.LargeResponsive,
    spoiler: boolean = false,
  ): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [
      ...container.components,
      Components.thumbnailAccessorySection(
        content,
        thumbnail_url,
        thumbnail_size,
        spoiler,
      ),
    ];
    this.data.component = container;

    return this;
  }

  /**
   * Add a section with overflow menu accessory component to the container
   * @param content The content of the associated text display
   * @param groups Up to 8 content groups
   * @returns The current builder
   */
  addOverflowMenuAccessorySection(
    content: string,
    groups: APIOverflowMenuGroup[],
  ): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [
      ...container.components,
      Components.overflowMenuAccessorySection(content, groups),
    ];
    this.data.component = container;

    return this;
  }

  /**
   * Add a separator component to the container
   * @param spacing The spacing of the separator
   * @param showDivider Display a divider line?
   * @returns The current builder
   */
  addSeparator(
    spacing: SeparatorSpacingSize = SeparatorSpacingSize.Large,
    showDivider: boolean = true,
  ): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [
      ...container.components,
      Components.separator(spacing, showDivider),
    ];
    this.data.component = container;

    return this;
  }

  /**
   * Add a media gallery component to the container
   * @param media The media to add to the gallery, up to 10
   * @returns The current builder
   */
  addMediaGallery(media: APIMediaGalleryItem[]): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [
      ...container.components,
      Components.mediaGallery(media),
    ];
    this.data.component = container;

    return this;
  }

  /**
   * Add a file component to the container
   * @param file The file to attach
   * @param spoiler Mark the file a spoiler?
   * @param name File name
   * @returns The current builder
   */
  addFile(
    file: APIUnfurledMediaItem,
    spoiler: boolean = false,
    name?: string,
  ): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [
      ...container.components,
      Components.file(file, spoiler, name),
    ];
    this.data.component = container;

    return this;
  }

  /**
   * Add an action row component to the container
   * @param components The components to be added to the action row, up to 5 (or 1 select)
   * @returns The current builder
   */
  addActionRow(
    components: APIComponentInMessageActionRow[],
  ): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [
      ...container.components,
      Components.actionRow(components),
    ];
    this.data.component = container;

    return this;
  }

  /**
   * Add a collapsible component to the container
   * @param items The items to be added to the collapsible
   * @returns The current builder
   */
  addCollapsible(items: APICollapsibleItem[]): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [
      ...container.components,
      Components.collapsible(items),
    ];
    this.data.component = container;

    return this;
  }

  /**
   * Set the accent color of the container
   * @param color The desired accent color
   * @returns The current builder
   */
  setAccentColor(color: number): EmbedContainerBuilder {
    let container = this.getContainer();
    container.accent_color = color;
    this.data.component = container;

    return this;
  }

  /**
   * Mark the entire container as a spoiler
   * @param spoiler Should the container be marked a spoiler?
   * @returns The current builder
   */
  setSpoiler(spoiler: boolean): EmbedContainerBuilder {
    let container = this.getContainer();
    container.spoiler = spoiler;
    this.data.component = container;

    return this;
  }

  /**
   * Mark the entire container as a spoiler, same as setSpoiler()
   * @returns The current builder
   */
  isSpoiler(): EmbedContainerBuilder {
    let container = this.getContainer();
    container.spoiler = true;
    this.data.component = container;

    return this;
  }

  /**
   * Add multiple components to the container at once
   * @param components A list of components of any type to be added to the container
   * @returns The current builder
   */
  addComponents(...components: APIComponentInContainer[]): EmbedContainerBuilder {
    let container = this.getContainer();
    container.components = [...container.components, ...components];
    this.data.component = container;

    return this;
  }

  /**
   * Send the current container to the specified webhook
   * @param url Discord webhook URL
   * @param username Override the default webhook username
   * @param avatar_url Override the default webhook avatar
   * @param send_as_message Send the payload without the parent container
   */
  async sendToWebhook(
    url: string,
    username?: string,
    avatar_url?: string,
    send_as_message: boolean = false
  ): Promise<void> {
    try {
      const u = new URL(url);
      if (!u.searchParams.has("with_components"))
        u.searchParams.append("with_components", "true");

      let payload = this.getWebhookPayload(username, avatar_url);

      let pl = null;

      if (send_as_message) {
        pl = { flags: payload.flags, components: (payload.components[0] as APIContainerComponent).components };
      } else pl = payload;

      if(pl) await fetch(u, {
        method: "POST",
        body: JSON.stringify(pl),
        headers: { "Content-Type": "application/json" },
      });
    } catch (e) {
      console.log(`Failed to execute webhook:`, e);
    }
  }

  /**
   * Strip all components from the parent container to send as a plain message
   * @returns A list of components stripped from the container
   */
  getComponents(): APIComponentInContainer[] {
    return this.data.component.components;
  }

  /**
   * Obtain a valid JSON payload containing only the container
   * @returns A finalized object consisting of the container and its child components
   */
  buildContainer(): APIContainerComponent {
    return this.data.component;
  }

  /**
   * Obtain a valid JSON payload for link preview embeds
   * @returns A finalized object consisting of the container formatted for link preview embeds
   */
  buildLinkPreviewEmbed(): MetaData {
    return this.data;
  }
}
