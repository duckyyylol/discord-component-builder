import { Components } from "./Components.js";
import { APICheckboxGroupOption, APIRadioGroupOption, ChannelType, FileUploadType, TextInputStyle, APIModalInteractionResponse, APIModalInteractionResponseCallbackComponent, APIModalInteractionResponseCallbackData, APISelectMenuDefaultValue, APISelectMenuOption, SelectMenuDefaultValueType } from "discord-api-types/v10";

export class ModalBuilder {
  data: APIModalInteractionResponse;

  constructor(title: string, custom_id: string) {
    this.data = { type: 9, data: { title, custom_id, components: [] } };
  }

  addStringSelect(custom_id: string, label: string, options: APISelectMenuOption[], description?: string | null, placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false): ModalBuilder {
    const parent = Components.label(label, Components.stringSelect(custom_id, options, placeholder, min_values, max_values, required, disabled), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addTextDisplay(content: string): ModalBuilder {
    this.data.data.components = [...this.getComponents(), Components.textDisplay(content)];
    return this;
  }

  addRoleSelect(custom_id: string, label: string, description?: string | null, placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: APISelectMenuDefaultValue<SelectMenuDefaultValueType.Role>[] = []): ModalBuilder {
    const parent = Components.label(label, Components.roleSelect (custom_id, placeholder, min_values, max_values, required, disabled, default_values), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addMentionableSelect(custom_id: string, label: string, description?: string | null, placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: APISelectMenuDefaultValue<any>[] = []): ModalBuilder {
    const parent = Components.label(label, Components.mentionableSelect (custom_id, placeholder, min_values, max_values, required, disabled, default_values), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addUserSelect(custom_id: string, label: string, description?: string | null, placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: APISelectMenuDefaultValue<SelectMenuDefaultValueType.User>[] = []): ModalBuilder {
    const parent = Components.label(label, Components.userSelect (custom_id, placeholder, min_values, max_values, required, disabled, default_values), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addChannelSelect(custom_id: string, label: string, description?: string | null, placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: APISelectMenuDefaultValue<SelectMenuDefaultValueType.Channel>[] = [], channel_types?: ChannelType[] | null): ModalBuilder {
    const parent = Components.label(label, Components.channelSelect (custom_id, placeholder, min_values, max_values, required, disabled, default_values, channel_types), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addShortTextInput(custom_id: string, label: string, description?: string | null, min_length: number = 1, max_length: number = 4000, required: boolean = true, value?: string | null, placeholder?: string | null): ModalBuilder {
    const parent = Components.label(label, Components.textInput(TextInputStyle.Short, custom_id, min_length, max_length, required, value, placeholder), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addParagraphTextInput(custom_id: string, label: string, description?: string | null, min_length: number = 1, max_length: number = 4000, required: boolean = true, value?: string | null, placeholder?: string | null): ModalBuilder {
    const parent = Components.label(label, Components.textInput(TextInputStyle.Paragraph, custom_id, min_length, max_length, required, value, placeholder), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addFileUpload(custom_id: string, label: string, description?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, file_types?: FileUploadType[] | null): ModalBuilder {
    const parent = Components.label(label, Components.fileUpload(custom_id, min_values, max_values, required, file_types), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addRadioGroup(custom_id: string, label: string, options: APIRadioGroupOption[], description?: string | null, required: boolean = true): ModalBuilder {
    const parent = Components.label(label, Components.radioGroup(custom_id, options, required), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addCheckboxGroup(custom_id: string, label: string, options: APICheckboxGroupOption[], description?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true): ModalBuilder {
    const parent = Components.label(label, Components.checkboxGroup(custom_id, options, min_values, max_values, required), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addCheckbox(custom_id: string, label: string, description?: string | null, is_default: boolean = true): ModalBuilder {
    const parent = Components.label(label, Components.checkbox(custom_id, is_default), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addColorPicker(custom_id: string, label: string, description?: string | null, required: boolean = true, default_color: number = 0x7289DA): ModalBuilder {
    const parent = Components.label(label, Components.colorPicker(custom_id, required, default_color), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  /**
   * Obtain a valid JSON payload containing only the modal's child components
   * @returns A finalized object consisting of the modal's child components
   */
  getComponents(): APIModalInteractionResponseCallbackComponent[] {
    return this.data.data.components;
  }

  /**
   * Obtain a valid JSON payload containing only the modal
   * @returns A finalized object consisting of the modal and its metadata
   */
  buildModal(): APIModalInteractionResponseCallbackData {
    return this.data.data;
  }

  /**
   * Obtain a valid JSON payload to respond to an interaction
   * @returns A finalized interaction response object containing the modal
   */
  buildInteractionResponse(): APIModalInteractionResponse {
    return this.data;
  }
}
