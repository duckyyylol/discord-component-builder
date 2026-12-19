import { ChannelTypes, CheckboxGroupOption, FileType, ModalChildComponent, RadioGroupOption, SelectDefaultOption, TextInputStyles } from "../component.types.js";
import { BaseSelectOption, ModalData, ModalInteractionResponseData } from "../modal.types.js";
import { Components } from "./Components.js";

export class ModalBuilder {
  data: ModalInteractionResponseData;

  constructor(title: string, custom_id: string) {
    this.data = { type: 9, data: { title, custom_id, components: [] } };
  }

  addStringSelect(custom_id: string, label: string, options: BaseSelectOption[], description?: string | null, placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false): ModalBuilder {
    const parent = Components.label(label, Components.stringSelect(custom_id, options, placeholder, min_values, max_values, required, disabled), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addRoleSelect(custom_id: string, label: string, options: BaseSelectOption[], description?: string | null, placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: SelectDefaultOption[] = []): ModalBuilder {
    const parent = Components.label(label, Components.roleSelect (custom_id, options, placeholder, min_values, max_values, required, disabled, default_values), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addMentionableSelect(custom_id: string, label: string, options: BaseSelectOption[], description?: string | null, placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: SelectDefaultOption[] = []): ModalBuilder {
    const parent = Components.label(label, Components.mentionableSelect (custom_id, options, placeholder, min_values, max_values, required, disabled, default_values), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addUserSelect(custom_id: string, label: string, options: BaseSelectOption[], description?: string | null, placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: SelectDefaultOption[] = []): ModalBuilder {
    const parent = Components.label(label, Components.userSelect (custom_id, options, placeholder, min_values, max_values, required, disabled, default_values), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addChannelSelect(custom_id: string, label: string, options: BaseSelectOption[], description?: string | null, placeholder?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, disabled: boolean = false, default_values: SelectDefaultOption[] = [], channel_types?: ChannelTypes[] | null): ModalBuilder {
    const parent = Components.label(label, Components.channelSelect (custom_id, options, placeholder, min_values, max_values, required, disabled, default_values, channel_types), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addShortTextInput(custom_id: string, label: string, description?: string | null, min_length: number = 1, max_length: number = 4000, required: boolean = true, value?: string | null, placeholder?: string | null): ModalBuilder {
    const parent = Components.label(label, Components.textInput(TextInputStyles.SHORT, custom_id, min_length, max_length, required, value, placeholder), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addParagraphTextInput(custom_id: string, label: string, description?: string | null, min_length: number = 1, max_length: number = 4000, required: boolean = true, value?: string | null, placeholder?: string | null): ModalBuilder {
    const parent = Components.label(label, Components.textInput(TextInputStyles.PARAGRAPH, custom_id, min_length, max_length, required, value, placeholder), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addFileUpload(custom_id: string, label: string, description?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true, file_types?: FileType[] | null): ModalBuilder {
    const parent = Components.label(label, Components.fileUpload(custom_id, min_values, max_values, required, file_types), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addRadioGroup(custom_id: string, label: string, options: RadioGroupOption[], description?: string | null, required: boolean = true): ModalBuilder {
    const parent = Components.label(label, Components.radioGroup(custom_id, options, required), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addCheckboxGroup(custom_id: string, label: string, options: CheckboxGroupOption[], description?: string | null, min_values: number = 1, max_values: number = 1, required: boolean = true): ModalBuilder {
    const parent = Components.label(label, Components.checkboxGroup(custom_id, options, min_values, max_values, required), description);
    this.data.data.components = [...this.getComponents(), parent];
    return this;
  }

  addCheckbox(custom_id: string, label: string, options: RadioGroupOption[], description?: string | null, is_default: boolean = true): ModalBuilder {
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
  getComponents(): ModalChildComponent[] {
    return this.data.data.components;
  }

  /**
   * Obtain a valid JSON payload containing only the modal
   * @returns A finalized object consisting of the modal and its metadata
   */
  buildModal(): ModalData {
    return this.data.data;
  }

  /**
   * Obtain a valid JSON payload to respond to an interaction
   * @returns A finalized interaction response object containing the modal
   */
  buildInteractionResponse(): ModalInteractionResponseData {
    return this.data;
  }
}
