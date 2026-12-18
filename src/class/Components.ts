import { TextDisplayComponent, ComponentTypes, ButtonStyles, ButtonComponent, ThumbnailComponent, OverflowMenuComponent, SectionComponent, ThumbnailSizes, MediaGalleryItem, MediaGalleryComponent, UnfurledMediaItem, FileComponent, OverflowMenuGroup, SeparatorSpacings, SeparatorComponent, Component, ActionRowComponent, CollapsibleItem, CollapsibleComponent, MenuActionItemComponent, MenuActionItemStyles, Emoji, SectionAccessoryComponent, ActionRowChildComponent, CollapsibleItemChildComponent } from "../index.js";

export class Components {
  static unfurledMediaItem(url: string): UnfurledMediaItem {
    return { url };
  }

  static textDisplay(content: string): TextDisplayComponent {
    return { type: ComponentTypes.TEXT_DISPLAY, content };
  }

  static button(style: ButtonStyles, data: Partial<ButtonComponent>): ButtonComponent {
    return { type: ComponentTypes.BUTTON, style, ...data };
  }

  static section(
    accessory: SectionAccessoryComponent,
    content: string,
  ): SectionComponent {
    return {
      type: ComponentTypes.SECTION,
      accessory,
      components: [this.textDisplay(content)],
    };
  }

  static thumbnail(
    url: URL,
    size: ThumbnailSizes = ThumbnailSizes.LARGE_RESPONSIVE,
    spoiler: boolean = false,
  ): ThumbnailComponent {
    return {
      type: ComponentTypes.THUMBNAIL,
      media: { url: url.toString() },
      size,
      spoiler,
    };
  }


  static mediaGallery(items: MediaGalleryItem[]): MediaGalleryComponent {
    return { type: ComponentTypes.MEDIA_GALLERY, items };
  }

  static file(
    file: UnfurledMediaItem,
    spoiler: boolean = false,
    name?: string,
  ): FileComponent {
    let toReturn: FileComponent = { type: ComponentTypes.FILE, file, spoiler };
    if (name) toReturn.name = name;
    return toReturn;
  }

  static thumbnailAccessorySection(
    content: string,
    thumbnail_url: URL,
    thumbnail_size: ThumbnailSizes = ThumbnailSizes.LARGE_RESPONSIVE,
    spoiler: boolean = false,
  ): SectionComponent {
    return this.section(
      this.thumbnail(thumbnail_url, thumbnail_size, spoiler),
      content,
    );
  }

  static linkButtonAccessorySection(
    content: string,
    button_label: string,
    button_url: URL,
  ): SectionComponent {
    return this.section(
      this.button(ButtonStyles.LINK, {
        label: button_label,
        url: button_url.toString(),
      }),
      content,
    );
  }

  static overflowMenuAccessorySection(content: string, groups: OverflowMenuGroup[]): SectionComponent {
    return this.section(this.overflowMenu(groups), content)
  }

  static separator(
    spacing: SeparatorSpacings = SeparatorSpacings.LARGE,
    showDivider: boolean = true,
  ): SeparatorComponent {
    return { type: ComponentTypes.SEPARATOR, spacing, divider: showDivider };
  }

  static actionRow(
    components: ActionRowChildComponent[],
  ): ActionRowComponent {
    return { type: ComponentTypes.ACTION_ROW, components };
  }

  static collapsibleItem(
    label: string,
    components: CollapsibleItemChildComponent[],
    description?: string,
    expanded: boolean = false,
  ): CollapsibleItem {
    let toReturn: CollapsibleItem = { components, label, expanded };
    if (description) toReturn.description = description;
    return toReturn;
  }

  static collapsible(items: CollapsibleItem[]): CollapsibleComponent {
    return { type: ComponentTypes.COLLAPSIBLE, items };
  }

  static overflowMenu(groups: OverflowMenuGroup[]): OverflowMenuComponent {
    return { type: ComponentTypes.OVERFLOW_MENU, groups };
  }

  static overflowMenuGroup(components: MenuActionItemComponent[], label?: string): OverflowMenuGroup {
    let toReturn: OverflowMenuGroup = { components };
    if (label) toReturn.label = label;

    return toReturn;
  }

  static menuActionItem(label: string, style: MenuActionItemStyles = MenuActionItemStyles.DEFAULT, description?: string, url?: string, emoji?: Emoji, custom_id?: string, disabled: boolean = false): MenuActionItemComponent {
    let toReturn: MenuActionItemComponent = { type: ComponentTypes.MENU_ACTION_ITEM, label, style, disabled };

    if (description) toReturn.description = description;
    if (custom_id) toReturn.custom_id = custom_id;
    if (url) toReturn.url = url;
    if (emoji) toReturn.emoji = emoji;

    return toReturn;
  }

  static linkMenuActionItem(label: string, url: string, description?: string, emoji?: Emoji, disabled: boolean = false): MenuActionItemComponent {
    return this.menuActionItem(label, MenuActionItemStyles.LINK, description, url, emoji, null, disabled);
  }



  static mediaGalleryItem(
    url: string,
    spoiler: boolean = false,
    description?: string,
  ): MediaGalleryItem {
    let toReturn: MediaGalleryItem = {
      media: this.unfurledMediaItem(url),
      spoiler,
    };
    if (description) toReturn.description = description;

    return toReturn;
  }
}
