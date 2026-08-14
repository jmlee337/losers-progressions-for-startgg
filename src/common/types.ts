type BasePhaseLink = {
  destPhaseId: number;
  maintainMatchup: boolean;
  isDefault: boolean;
  // 1 placement 2 remainder 3 direct
  type: number;
  destSeedOrder: number;
  destBracketSide: number;
  originPlacement: number | null;
  originPhaseId: number | null;
  originLosses: number | null;
};

export type NewOriginPhaseLink = BasePhaseLink & {
  cId: string;
};

export type RendererPhaseLink = BasePhaseLink & {
  id: number;
  numSeeds: number;
};

export type RendererPhase = {
  id: number;
  name: string;
  bracketType: number;
  groupCount: number;
  numProgressing: number;
  destPhaseLinks: RendererPhaseLink[];
  originPhaseLinks: RendererPhaseLink[];
  winnersTargetPhaseId: number | null;
};

export type SelectableEvent = {
  id: number;
  name: string;
  phaseIds: number[];
};

export type RendererEvent = SelectableEvent & {
  phases: RendererPhase[];
};

export type SelectableTournament = {
  name: string;
  slug: string;
};

export type RendererTournament = SelectableTournament & {
  events: SelectableEvent[];
};
