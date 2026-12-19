import { randomUUID } from "crypto";
import { TextDisplayComponent, ComponentTypes, ButtonStyles, ButtonComponent, ThumbnailComponent, OverflowMenuComponent, SectionComponent, ThumbnailSizes, MediaGalleryItem, MediaGalleryComponent, UnfurledMediaItem, FileComponent, OverflowMenuGroup, SeparatorSpacings, SeparatorComponent, Component, ActionRowComponent, CollapsibleItem, CollapsibleComponent, MenuActionItemComponent, MenuActionItemStyles, Emoji, SectionAccessoryComponent, ActionRowChildComponent, CollapsibleItemChildComponent, BaseSelectOption, StringSelectComponent, BaseSelectComponent, SelectStyleComponentTypes, SelectDefaultOption, ChannelTypes, ChannelSelectComponent, SelectComponentsWithDefaultOption, UserSelectComponent, RoleSelectComponent, MentionableSelectComponent, TextInputStyles, TextInputComponent, LabelChildComponent, LabelComponent, FileUploadComponent, FileType, RadioGroupOption, RadioGroupComponent, CheckboxGroupOption, CheckboxGroupComponent, CheckboxComponent, ColorPickerComponent } from "../index.js";

export class Components {
  static unfurledMediaItem(url: string): UnfurledMediaItem {
    return { url };
  }

  static textDisplay(content: string): TextDisplayComponent {
    return { uid: randomUUID(), type: ComponentTypes.TEXT_DISPLAY, content };
  }

  static button(style: ButtonStyles, data: Partial<ButtonComponent>): ButtonComponent {
    return { uid: randomUUID(), type: ComponentTypes.BUTTON, style, ...data };
  }

  static section(
    accessory: SectionAccessoryComponent,
    content: string,
  ): SectionComponent {
    return {uid: randomUUID(),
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
      uid: randomUUID(), type: ComponentTypes.THUMBNAIL,
      media: { url: url.toString() },
      size,
      spoiler,
    };
  }


  static mediaGallery(items: MediaGalleryItem[]): MediaGalleryComponent {
    return { uid: randomUUID(), type: ComponentTypes.MEDIA_GALLERY, items };
  }

  static file(
    file: UnfurledMediaItem,
    spoiler: boolean = false,
    name?: string | null,
  ): FileComponent {
    let toReturn: FileComponent = { uid: randomUUID(), type: ComponentTypes.FILE, file, spoiler };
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
    return { uid: randomUUID(), type: ComponentTypes.SEPARATOR, spacing, divider: showDivider };
  }

  static actionRow(
    components: ActionRowChildComponent[],
  ): ActionRowComponent {
    return { uid: randomUUID(), type: ComponentTypes.ACTION_ROW, components };
  }

  static collapsibleItem(
    label: string,
    components: CollapsibleItemChildComponent[],
    description?: string | null,
    expanded: boolean = false,
  ): CollapsibleItem {
    let toReturn: CollapsibleItem = { components, label, expanded };
    if (description) toReturn.description = description;
    return toReturn;
  }

  static collapsible(items: CollapsibleItem[]): CollapsibleComponent {
    return { uid: randomUUID(), type: ComponentTypes.COLLAPSIBLE, items };
  }

  static overflowMenu(groups: OverflowMenuGroup[]): OverflowMenuComponent {
    return { uid: randomUUID(), type: ComponentTypes.OVERFLOW_MENU, groups };
  }

  static overflowMenuGroup(components: MenuActionItemComponent[], label?: string): OverflowMenuGroup {
    let toReturn: OverflowMenuGroup = { components };
    if (label) toReturn.label = label;

    return toReturn;
  }

  static menuActionItem(label: string, style: MenuActionItemStyles = MenuActionItemStyles.DEFAULT, description?: string | null, url?: string | null, emoji?: Emoji | null, custom_id?: string | null, disabled: boolean = false): MenuActionItemComponent {
    let toReturn: MenuActionItemComponent = { uid: randomUUID(), type: ComponentTypes.MENU_ACTION_ITEM, label, style, disabled };

    if (description) toReturn.description = description;
    if (custom_id) toReturn.custom_id = custom_id;
    if (url) toReturn.url = url;
    if (emoji) toReturn.emoji = emoji;

    return toReturn;
  }

  static linkMenuActionItem(label: string, url: string, description?: string | null, emoji?: Emoji | null, disabled: boolean = false): MenuActionItemComponent {
    return this.menuActionItem(label, MenuActionItemStyles.LINK, description, url, emoji, null, disabled);
  }

  static mediaGalleryItem(
    url: string,
    spoiler: boolean = false,
    description?: string | null,
  ): MediaGalleryItem {
    let toReturn: MediaGalleryItem = {
      media: this.unfurledMediaItem(url),
      spoiler,
    };
    if (description) toReturn.description = description;

    return toReturn;
  }

  static selectOption(label: string, value: string, description?: string | null, emoji?: Emoji | null, is_default: boolean = false): BaseSelectOption {
    let toReturn: BaseSelectOption = {
      label,
      value
    };

    if (description) toReturn.description = description;
    if (emoji) toReturn.emoji = emoji;
    if (is_default) toReturn.default = is_default;

    return toReturn;
  }

  static select<T extends SelectStyleComponentTypes>(type: T, custom_id: string, options: BaseSelectOption[], placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: SelectDefaultOption[] | null = [], channel_types?: ChannelTypes[] | null): BaseSelectComponent {
    let toReturn: BaseSelectComponent = { uid: randomUUID(), type, custom_id, options, placeholder, min_values, max_values, required, disabled };
    if (channel_types) {
      (toReturn as ChannelSelectComponent).channel_types = channel_types;
    }
    if (default_values) (toReturn as SelectComponentsWithDefaultOption).default_values = default_values;
    return toReturn;
  }

  static stringSelect(custom_id: string, options: BaseSelectOption[], placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false): StringSelectComponent {
    return this.select<ComponentTypes.STRING_SELECT>(ComponentTypes.STRING_SELECT, custom_id, options, placeholder, min_values, max_values, required, disabled);
  }

  static userSelect(custom_id: string, options: BaseSelectOption[], placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: SelectDefaultOption[] = []): UserSelectComponent {
    return this.select<ComponentTypes.USER_SELECT>(ComponentTypes.USER_SELECT, custom_id, options, placeholder, min_values, max_values, required, disabled, default_values);
  }

  static roleSelect(custom_id: string, options: BaseSelectOption[], placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: SelectDefaultOption[] = []): RoleSelectComponent {
    return this.select<ComponentTypes.ROLE_SELECT>(ComponentTypes.ROLE_SELECT, custom_id, options, placeholder, min_values, max_values, required, disabled, default_values);
  }

  static mentionableSelect(custom_id: string, options: BaseSelectOption[], placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: SelectDefaultOption[] = []): MentionableSelectComponent {
    return this.select<ComponentTypes.MENTIONABLE_SELECT>(ComponentTypes.MENTIONABLE_SELECT, custom_id, options, placeholder, min_values, max_values, required, disabled, default_values);
  }

  static channelSelect(custom_id: string, options: BaseSelectOption[], placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: SelectDefaultOption[] = [], channel_types?: ChannelTypes[] | null): ChannelSelectComponent {
    return this.select<ComponentTypes.CHANNEL_SELECT>(ComponentTypes.CHANNEL_SELECT, custom_id, options, placeholder, min_values, max_values, required, disabled, default_values, channel_types);
  }

  static textInput(style: TextInputStyles, custom_id: string, min_length: number = 1, max_length: number = 4000, required: boolean = true, value?: string | null, placeholder?: string | null): TextInputComponent {
    return { uid: randomUUID(), type: ComponentTypes.TEXT_INPUT, custom_id, style, min_length, max_length, required, value, placeholder };
  }

  static label(label: string, component: LabelChildComponent, description?: string | null): LabelComponent {
    return { uid: randomUUID(), type: ComponentTypes.LABEL, label, component, description };
  }

  static fileUpload(custom_id: string, min_values: number = 1, max_values: number = 1, required: boolean = true, file_types?: FileType[] | null): FileUploadComponent {
    return { uid: randomUUID(), type: ComponentTypes.FILE_UPLOAD, custom_id, min_values, max_values, required, file_types };
  }

  static radioOption(label: string, value: string, description?: string | null, is_default: boolean = false): RadioGroupOption {
    return { label, value, description, default: is_default };
  }

  static checkboxOption(label: string, value: string, description?: string | null, is_default: boolean = false): CheckboxGroupOption {
    return { label, value, description, default: is_default };
  }

  static radioGroup(custom_id: string, options: RadioGroupOption[], required: boolean = true): RadioGroupComponent {
    return { uid: randomUUID(), type: ComponentTypes.RADIO_GROUP, custom_id, options, required };
  }

  static checkbox(custom_id: string, is_default: boolean = false): CheckboxComponent {
    return { uid: randomUUID(), type: ComponentTypes.CHECKBOX, custom_id, default: is_default };
  }

  static checkboxGroup(custom_id: string, options: CheckboxGroupOption[], min_values: number = 1, max_values: number = 1, required: boolean = true): CheckboxGroupComponent {
    return { uid: randomUUID(), type: ComponentTypes.CHECKBOX_GROUP, custom_id, options, min_values, max_values, required };
  }

  // blurple my beloved
  static colorPicker(custom_id: string, required: boolean = true, default_color: number = 0x7289DA): ColorPickerComponent {
    return { uid: randomUUID(), type: ComponentTypes.COLOR_PICKER, custom_id, required, default: default_color };
  }
}
