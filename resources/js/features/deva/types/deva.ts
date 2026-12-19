export type DevaState =
    | 'idle'
    | 'greeting'
    | 'thinking'
    | 'speaking'
    | 'guiding'
    | 'navigation'
    | 'success'
    | 'error'
    | 'hidden';

export type PortfolioDestination =
    | 'home'
    | 'about'
    | 'skills'
    | 'projects'
    | 'certificates'
    | 'experience'
    | 'workspace'
    | 'games'
    | 'contact'
    | 'terminal';

export interface DevaQuickAction {
    id: string;
    labelId: string;
    labelEn: string;
    destination: PortfolioDestination;
    path: string;
    sectionId?: string;
    replyId: string;
    replyEn: string;
}

export interface DevaIntentRule {
    id: string;
    keywords: string[];
    destination?: PortfolioDestination;
    sectionId?: string;
    replyId: string;
    replyEn: string;
    resultingState?: DevaState;
}

export interface DevaMessageEntry {
    id: string;
    sender: 'user' | 'deva';
    text: string;
    destination?: PortfolioDestination;
    sectionId?: string;
}

export interface DevaTourStep {
    destination: PortfolioDestination;
    sectionId?: string;
    titleId: string;
    titleEn: string;
    narrationId: string;
    narrationEn: string;
}
