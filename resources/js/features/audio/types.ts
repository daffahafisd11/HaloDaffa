export type SoundEffectId =
    | 'bootReady'
    | 'devaAppear'
    | 'devaRespond'
    | 'navigate'
    | 'notify'
    | 'terminalExec'
    | 'terminalType'
    | 'gameStart'
    | 'gameSuccess'
    | 'gameError'
    | 'modalOpen'
    | 'modalClose';

export interface AudioCategoryPreferences {
    ui: boolean;
    deva: boolean;
    terminal: boolean;
    terminalTyping: boolean;
    games: boolean;
}

export interface AudioPreferences {
    enabled: boolean;
    volume: number;
    categories: AudioCategoryPreferences;
}
