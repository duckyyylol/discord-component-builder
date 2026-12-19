import { Emoji, ModalChildComponent } from "./component.types.js";

export interface ModalData {
  custom_id: string;
  title: string;
  components: ModalChildComponent[];
}

export interface ModalInteractionResponseData {
  type: 9; // https://docs.discord.com/developers/interactions/receiving-and-responding#interaction-response-object-interaction-callback-type
  data: ModalData;
}

export interface BaseSelectOption {
  label: string;
  value: string;
  description?: string | null;
  emoji?: Emoji | null;
  default?: boolean | null;
}
