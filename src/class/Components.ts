import {
  APISectionAccessoryComponent,
  APISectionComponent,
  ButtonStyle,
  ComponentType,
  APIButtonComponent,
  APITextDisplayComponent,
  APIUnfurledMediaItem,
  ThumbnailSize,
  APIMediaGalleryComponent,
  APIOverflowMenuGroup,
  SeparatorSpacingSize,
  APISeparatorComponent,
  APIActionRowComponent,
  APICollapsibleComponent,
  MenuActionItemStyle,
  APISelectMenuOption,
  APISelectMenuDefaultValue,
  ChannelType,
  TextInputStyle,
  APITextInputComponent,
  APIComponentInLabel,
  APILabelComponent,
  APIFileUploadComponent,
  FileUploadType,
  APIRadioGroupComponent,
  APICheckboxComponent,
  APICheckboxGroupComponent,
  APIColorPickerComponent,
  APIChannelSelectComponent,
  APICheckboxGroupOption,
  APICollapsibleItem,
  APIComponentInCollapsibleItem,
  APIFileComponent,
  APIMediaGalleryItem,
  APIMentionableSelectComponent,
  APIMenuActionItemComponent,
  APIMenuActionItemComponentWithCustomId,
  APIMenuActionItemComponentWithURL,
  APIMessageComponentEmoji,
  APIOverflowMenuComponent,
  APIRadioGroupOption,
  APIRoleSelectComponent,
  APIStringSelectComponent,
  APIThumbnailComponent,
  APIUserSelectComponent,
  SelectMenuDefaultValueType,
} from "discord-api-types/v10";
import { APIComponentInMessageActionRow } from "discord-api-types/v9";

export class Components {
  static unfurledMediaItem(url: string): APIUnfurledMediaItem {
    return { url };
  }

  static textDisplay(content: string): APITextDisplayComponent {
    return { type: ComponentType.TextDisplay, content };
  }

  static button(
    style: ButtonStyle,
    data: Partial<APIButtonComponent>,
  ): APIButtonComponent {
    return {
      type: ComponentType.Button,
      style: style,
      ...data,
    } as APIButtonComponent;
  }

  static secondaryButton(
    data: Partial<APIButtonComponent>,
  ): APIButtonComponent {
    return this.button(ButtonStyle.Secondary, data) as APIButtonComponent;
  }

  static primaryButton(data: Partial<APIButtonComponent>): APIButtonComponent {
    return this.button(ButtonStyle.Primary, data) as APIButtonComponent;
  }

  static dangerButton(data: Partial<APIButtonComponent>): APIButtonComponent {
    return this.button(ButtonStyle.Danger, data) as APIButtonComponent;
  }

  static successButton(data: Partial<APIButtonComponent>): APIButtonComponent {
    return this.button(ButtonStyle.Success, data) as APIButtonComponent;
  }

  static linkButton(data: Partial<APIButtonComponent>): APIButtonComponent {
    return this.button(ButtonStyle.Link, data) as APIButtonComponent;
  }

  static section(
    accessory: APISectionAccessoryComponent,
    content: string,
  ): APISectionComponent {
    return {
      type: ComponentType.Section,
      accessory,
      components: [this.textDisplay(content)],
    };
  }

  static thumbnail(
    url: URL,
    size: ThumbnailSize = ThumbnailSize.LargeResponsive,
    spoiler: boolean = false,
  ): APIThumbnailComponent {
    return {
      type: ComponentType.Thumbnail,
      media: { url: url.toString() },
      size,
      spoiler,
    };
  }

  static mediaGallery(items: APIMediaGalleryItem[]): APIMediaGalleryComponent {
    return { type: ComponentType.MediaGallery, items };
  }

  static file(
    file: APIUnfurledMediaItem,
    spoiler: boolean = false,
    name?: string | null,
  ): APIFileComponent {
    let toReturn: APIFileComponent = {
      type: ComponentType.File,
      file,
      spoiler,
    };
    if (name) toReturn.name = name;
    return toReturn;
  }

  static thumbnailAccessorySection(
    content: string,
    thumbnail_url: URL,
    thumbnail_size: ThumbnailSize = ThumbnailSize.LargeResponsive,
    spoiler: boolean = false,
  ): APISectionComponent {
    return this.section(
      this.thumbnail(thumbnail_url, thumbnail_size, spoiler),
      content,
    );
  }

  static linkButtonAccessorySection(
    content: string,
    button_label: string,
    button_url: URL,
  ): APISectionComponent {
    return this.section(
      this.linkButton({
        label: button_label,
        url: button_url.toString(),
      }),
      content,
    );
  }

  static overflowMenuAccessorySection(
    content: string,
    groups: APIOverflowMenuGroup[],
  ): APISectionComponent {
    return this.section(this.overflowMenu(groups), content);
  }

  static separator(
    spacing: SeparatorSpacingSize = SeparatorSpacingSize.Large,
    showDivider: boolean = true,
  ): APISeparatorComponent {
    return { type: ComponentType.Separator, spacing, divider: showDivider };
  }

  static actionRow(
    components: APIComponentInMessageActionRow[],
  ): APIActionRowComponent<APIComponentInMessageActionRow> {
    return { type: ComponentType.ActionRow, components };
  }

  static collapsibleItem(
    label: string,
    components: APIComponentInCollapsibleItem[],
    description?: string | null,
    expanded: boolean = false,
  ): APICollapsibleItem {
    let toReturn: APICollapsibleItem = { components, label, expanded };
    if (description) toReturn.description = description;
    return toReturn;
  }

  static collapsible(items: APICollapsibleItem[]): APICollapsibleComponent {
    return { type: ComponentType.Collapsible, items };
  }

  static overflowMenu(
    groups: APIOverflowMenuGroup[],
  ): APIOverflowMenuComponent {
    return { type: ComponentType.OverflowMenu, groups };
  }

  static overflowMenuGroup(
    components: APIMenuActionItemComponent[],
    label?: string,
  ): APIOverflowMenuGroup {
    let toReturn: APIOverflowMenuGroup = { components };
    if (label) toReturn.label = label;

    return toReturn;
  }

  static defaultMenuActionItem(
    label: string,
    custom_id: string,
    description?: string | null,
    emoji?: APIMessageComponentEmoji | null,
    disabled: boolean = false,
  ): APIMenuActionItemComponentWithCustomId {
    return {
      type: ComponentType.MenuActionItem,
      custom_id,
      label,
      description,
      emoji,
      disabled,
      style: MenuActionItemStyle.Default,
    };
  }

  static dangerMenuActionItem(
    label: string,
    custom_id: string,
    description?: string | null,
    emoji?: APIMessageComponentEmoji | null,
    disabled: boolean = false,
  ): APIMenuActionItemComponentWithCustomId {
    return {
      type: ComponentType.MenuActionItem,
      custom_id,
      label,
      description,
      emoji,
      disabled,
      style: MenuActionItemStyle.Danger,
    };
  }

  static linkMenuActionItem(
    label: string,
    url: string,
    description?: string | null,
    emoji?: APIMessageComponentEmoji | null,
    disabled: boolean = false,
  ): APIMenuActionItemComponentWithURL {
    return {
      type: ComponentType.MenuActionItem,
      style: MenuActionItemStyle.Link,
      url,
      label,
      description,
      emoji,
      disabled,
    };
  }

  static mediaGalleryItem(
    url: string,
    spoiler: boolean = false,
    description?: string | null,
  ): APIMediaGalleryItem {
    let toReturn: APIMediaGalleryItem = {
      media: this.unfurledMediaItem(url),
      spoiler,
    };
    if (description) toReturn.description = description;

    return toReturn;
  }

  static selectOption(
    label: string,
    value: string,
    description?: string | null,
    emoji?: APIMessageComponentEmoji | null,
    is_default: boolean = false,
  ): APISelectMenuOption {
    let toReturn: APISelectMenuOption = {
      label,
      value,
    };

    if (description) toReturn.description = description;
    if (emoji) toReturn.emoji = emoji;
    if (is_default) toReturn.default = is_default;

    return toReturn;
  }

  static stringSelect(
    custom_id: string,
    options: APISelectMenuOption[],
    placeholder?: string | null,
    min_values: number = 1,
    max_values: number = 1,
    required: boolean = true,
    disabled: boolean = false,
  ): APIStringSelectComponent {
    // return this.select<ComponentType.STRING_SELECT>(ComponentType.STRING_SELECT, custom_id, options, placeholder, min_values, max_values, required, disabled);
    return {
      type: ComponentType.StringSelect,
      custom_id,
      options,
      disabled,
      placeholder,
      max_values,
      min_values,
      required,
    };
  }

  static userSelect(
    custom_id: string,
    placeholder?: string | null,
    min_values: number = 1,
    max_values: number = 1,
    required: boolean = true,
    disabled: boolean = false,
    default_values: APISelectMenuDefaultValue<SelectMenuDefaultValueType.User>[] = [],
  ): APIUserSelectComponent {
    return {
      type: ComponentType.UserSelect,
      custom_id,
      disabled,
      placeholder,
      max_values,
      min_values,
      required,
      default_values,
    };
  }

  static roleSelect(
    custom_id: string,
    placeholder?: string | null,
    min_values: number = 1,
    max_values: number = 1,
    required: boolean = true,
    disabled: boolean = false,
    default_values: APISelectMenuDefaultValue<SelectMenuDefaultValueType.Role>[] = [],
  ): APIRoleSelectComponent {
    return {
      type: ComponentType.RoleSelect,
      custom_id,
      disabled,
      placeholder,
      max_values,
      min_values,
      required,
      default_values,
    };
  }

  static mentionableSelect(
    custom_id: string,
    placeholder?: string | null,
    min_values: number = 1,
    max_values: number = 1,
    required: boolean = true,
    disabled: boolean = false,
    default_values: APISelectMenuDefaultValue<any>[] = [],
  ): APIMentionableSelectComponent {
    return {
      type: ComponentType.MentionableSelect,
      custom_id,
      disabled,
      placeholder,
      max_values,
      min_values,
      required,
      default_values,
    };
  }

  static channelSelect(
    custom_id: string,
    placeholder?: string | null,
    min_values: number = 1,
    max_values: number = 1,
    required: boolean = true,
    disabled: boolean = false,
    default_values: APISelectMenuDefaultValue<SelectMenuDefaultValueType.Channel>[] = [],
    channel_types?: ChannelType[] | null,
  ): APIChannelSelectComponent {
    return {
      type: ComponentType.ChannelSelect,
      custom_id,
      disabled,
      placeholder,
      max_values,
      min_values,
      required,
      default_values,
      channel_types,
    };
  }

  static textInput(
    style: TextInputStyle,
    custom_id: string,
    min_length: number = 1,
    max_length: number = 4000,
    required: boolean = true,
    value?: string | null,
    placeholder?: string | null,
  ): APITextInputComponent {
    return {
      type: ComponentType.TextInput,
      custom_id,
      style,
      min_length,
      max_length,
      required,
      value,
      placeholder,
    };
  }

  static label(
    label: string,
    component: APIComponentInLabel,
    description?: string | null,
  ): APILabelComponent {
    return { type: ComponentType.Label, label, component, description };
  }

  static fileUpload(
    custom_id: string,
    min_values: number = 1,
    max_values: number = 1,
    required: boolean = true,
    file_types?: FileUploadType[] | null,
  ): APIFileUploadComponent {
    return {
      type: ComponentType.FileUpload,
      custom_id,
      min_values,
      max_values,
      required,
      file_types,
    };
  }

  static radioOption(
    label: string,
    value: string,
    description?: string | null,
    is_default: boolean = false,
  ): APIRadioGroupOption {
    return { label, value, description, default: is_default };
  }

  static checkboxOption(
    label: string,
    value: string,
    description?: string | null,
    is_default: boolean = false,
  ): APICheckboxGroupOption {
    return { label, value, description, default: is_default };
  }

  static radioGroup(
    custom_id: string,
    options: APIRadioGroupOption[],
    required: boolean = true,
  ): APIRadioGroupComponent {
    return { type: ComponentType.RadioGroup, custom_id, options, required };
  }

  static checkbox(
    custom_id: string,
    is_default: boolean = false,
  ): APICheckboxComponent {
    return { type: ComponentType.Checkbox, custom_id, default: is_default };
  }

  static checkboxGroup(
    custom_id: string,
    options: APICheckboxGroupOption[],
    min_values: number = 1,
    max_values: number = 1,
    required: boolean = true,
  ): APICheckboxGroupComponent {
    return {
      type: ComponentType.CheckboxGroup,
      custom_id,
      options,
      min_values,
      max_values,
      required,
    };
  }

  // blurple my beloved
  static colorPicker(
    custom_id: string,
    required: boolean = true,
    default_color: number = 0x7289da,
  ): APIColorPickerComponent {
    return {
      type: ComponentType.ColorPicker,
      custom_id,
      required,
      default: default_color,
    };
  }
}
