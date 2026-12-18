export enum ComponentTypes {
  ACTION_ROW = 1,
  BUTTON = 2,
  STRING_SELECT = 3,
  TEXT_INPUT = 4,
  USER_SELECT = 5,
  ROLE_SELECT = 6,
  MENTIONABLE_SELECT = 7,
  CHANNEL_SELECT = 8,
  SECTION = 9,
  TEXT_DISPLAY = 10,
  THUMBNAIL = 11,
  MEDIA_GALLERY = 12,
  FILE = 13,
  SEPARATOR = 14,
  CONTAINER = 17,
  LABEL = 18,
  FILE_UPLOAD = 19,
  RADIO_GROUP = 21,
  CHECKBOX_GROUP = 22,
  CHECKBOX = 23,
  COLLAPSIBLE = 24,
  OVERFLOW_MENU = 25,
  MENU_ACTION_ITEM = 26,
  COLOR_PICKER = 28,
}

export type ActionRowChildComponent =
  | ButtonComponent
  | OverflowMenuComponent
  | StringSelectComponent
  | UserSelectComponent
  | RoleSelectComponent
  | ChannelSelectComponent
  | MentionableSelectComponent;

export type SectionChildComponent = TextDisplayComponent;

export type SectionAccessoryComponent =
  ButtonComponent | ThumbnailComponent | OverflowMenuComponent;

export type ContainerChildComponent =
  | ActionRowComponent
  | TextDisplayComponent
  | SectionComponent
  | MediaGalleryComponent
  | SeparatorComponent
  | FileComponent
  | CollapsibleComponent;

export type CollapsibleItemChildComponent =
  | ActionRowComponent
  | SectionComponent
  | TextDisplayComponent
  | MediaGalleryComponent
  | FileComponent
  | SeparatorComponent;

export type LabelChildComponent =
  | TextInputComponent
  | StringSelectComponent
  | UserSelectComponent
  | RoleSelectComponent
  | ChannelSelectComponent
  | MentionableSelectComponent
  | FileUploadComponent
  | RadioGroupComponent
  | CheckboxComponent
  | CheckboxGroupComponent
  | ColorPickerComponent;

export type SelectStyleComponentTypes =
  | ComponentTypes.STRING_SELECT
  | ComponentTypes.USER_SELECT
  | ComponentTypes.ROLE_SELECT
  | ComponentTypes.CHANNEL_SELECT
  | ComponentTypes.MENTIONABLE_SELECT;

export enum ChannelTypes {
  GUILD_TEXT = 0,
  DM = 1,
  GUILD_VOICE = 2,
  GROUP_DM = 3,
  GUILD_CATEGORY = 4,
  GUILD_ANNOUNCEMENT = 5,
  ANNOUNCEMENT_THREAD = 10,
  PUBLIC_THREAD = 11,
  PRIVATE_THREAD = 12,
  GUILD_STAGE_VOICE = 13,
  GUILD_DIRECTORY = 14,
  GUILD_FORUM = 15,
  GUILD_MEDIA = 16,
}

export enum ButtonStyles {
  PRIMARY = 1,
  SECONDARY = 2,
  SUCCESS = 3,
  DANGER = 4,
  LINK = 5,
}

export enum SeparatorSpacings {
  SMALL = 1,
  LARGE = 2,
}

export enum TextInputStyles {
  SHORT = 1,
  PARAGRAPH = 2,
}

export enum ThumbnailSizes {
  LARGE_RESPONSIVE = 0,
  LARGE = 1,
  MEDIUM_RESPONSIVE = 2,
  MEDIUM = 3,
  SMALL = 4,
}

export enum MenuActionItemStyles {
  DEFAULT = 1,
  DANGER = 2,
  LINK = 3,
}

export interface Emoji {
  id?: string;
  name?: string;
  animated?: boolean;
}

export interface UnfurledMediaItem {
  url: string;
}

export interface MediaGalleryItem {
  media: UnfurledMediaItem;
  description?: string;
  spoiler?: boolean;
}

export interface SelectOption {
  label: string;
  value: string;
  description?: string;
  emoji?: Emoji;
  default?: boolean;
}

export interface SelectDefaultOption {
  id: string;
  type: "user" | "role" | "channel";
}

export interface CollapsibleItem {
  label: string;
  description?: string;
  expanded?: boolean;
  components: CollapsibleItemChildComponent[];
}

export interface RadioGroupOption {
  value: string;
  label: string;
  description?: string;
  default?: boolean;
}

export interface CheckboxGroupOption extends RadioGroupOption {}

export interface OverflowMenuGroup {
  label?: string;
  components: MenuActionItemComponent[];
}

export interface Component<T extends ComponentTypes> {
  type: T;
  id?: number;
}

export interface BaseSelectComponent extends Component<SelectStyleComponentTypes> {
  custom_id: string;
  options: SelectOption[];
  placeholder?: string;
  min_values?: number;
  max_values?: number;
  required?: boolean;
  disabled?: boolean;
}

export interface MetaData {
  component: ContainerComponent;
}

export interface PartialWebhookPayload {
  flags: number;
  username?: string;
  avatar_url?: string;
  components: Component<any>[];
}

export interface ContainerComponent extends Component<ComponentTypes.CONTAINER> {
  accent_color?: number;
  spoiler?: boolean;
  components: ContainerChildComponent[];
}

export interface MediaGalleryComponent extends Component<ComponentTypes.MEDIA_GALLERY> {
  items: MediaGalleryItem[];
}

export interface ThumbnailComponent extends Component<ComponentTypes.THUMBNAIL> {
  media: UnfurledMediaItem;
  description?: string;
  spoiler?: boolean;
  size?: ThumbnailSizes;
}

export interface ButtonComponent extends Component<ComponentTypes.BUTTON> {
  style: ButtonStyles;
  label?: string;
  emoji?: Partial<Emoji>;
  custom_id?: string;
  url?: string;
  disabled?: boolean;
}

export interface SeparatorComponent extends Component<ComponentTypes.SEPARATOR> {
  divider?: boolean;
  spacing?: SeparatorSpacings;
}

export interface SectionComponent extends Component<ComponentTypes.SECTION> {
  accessory: SectionAccessoryComponent;
  components: SectionChildComponent[];
}

export interface TextDisplayComponent extends Component<ComponentTypes.TEXT_DISPLAY> {
  content: string;
}

export interface ActionRowComponent extends Component<ComponentTypes.ACTION_ROW> {
  components: ActionRowChildComponent[];
}

export interface StringSelectComponent extends BaseSelectComponent {}

export interface UserSelectComponent extends BaseSelectComponent {
  default_values?: SelectDefaultOption[];
}

export interface RoleSelectComponent extends BaseSelectComponent {
  default_values?: SelectDefaultOption[];
}

export interface ChannelSelectComponent extends BaseSelectComponent {
  default_values?: SelectDefaultOption[];
  channel_types?: ChannelTypes[];
}

export interface MentionableSelectComponent extends BaseSelectComponent {
  default_values?: SelectDefaultOption[];
}

export interface TextInputComponent extends Component<ComponentTypes.TEXT_INPUT> {
  custom_id: string;
  style: TextInputStyles;
  min_length?: number;
  max_length?: number;
  required?: boolean;
  value?: string;
  placeholder?: string;
}

export interface FileComponent extends Component<ComponentTypes.FILE> {
  file: UnfurledMediaItem;
  spoiler?: boolean;
  name?: string;
}

export interface CollapsibleComponent extends Component<ComponentTypes.COLLAPSIBLE> {
  items: CollapsibleItem[];
}

export interface LabelComponent extends Component<ComponentTypes.LABEL> {
  label: string;
  description?: string;
  component: LabelChildComponent;
}

export interface FileUploadComponent extends Component<ComponentTypes.FILE_UPLOAD> {
  custom_id: string;
  min_values?: number;
  max_values?: number;
  required?: boolean;
  file_types?: (
    | "image"
    | "video"
    | "audio"
    | ".png"
    | ".gif"
    | ".jpg"
    | ".jpeg"
    | ".jfif"
    | ".webp"
    | ".avif"
    | ".mp4"
    | ".mov"
    | ".qt"
    | ".webm"
    | ".mp3"
    | ".m4a"
    | ".wav"
    | ".ogg"
    | ".opus"
    | ".flac"
    | string
  )[];
}

export interface RadioGroupComponent extends Component<ComponentTypes.RADIO_GROUP> {
  custom_id: string;
  options: RadioGroupOption[];
  required?: boolean;
}

export interface CheckboxGroupComponent extends Component<ComponentTypes.CHECKBOX_GROUP> {
  custom_id: string;
  options: CheckboxGroupOption[];
  min_values?: number;
  max_values?: number;
  required?: boolean;
}

export interface CheckboxComponent extends Component<ComponentTypes.CHECKBOX> {
  custom_id: string;
  default?: boolean;
}

export interface MenuActionItemComponent extends Component<ComponentTypes.MENU_ACTION_ITEM> {
  custom_id?: string;
  label: string;
  style?: MenuActionItemStyles;
  description?: string;
  url?: string;
  emoji?: Emoji;
  disabled?: boolean;
}

export interface OverflowMenuComponent extends Component<ComponentTypes.OVERFLOW_MENU> {
  groups: OverflowMenuGroup[];
}

export interface ColorPickerComponent extends Component<ComponentTypes.COLOR_PICKER> {
  custom_id: string;
  required?: boolean;
  default?: number;
}
