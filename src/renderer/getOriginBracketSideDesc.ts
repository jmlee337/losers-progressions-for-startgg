import { RendererPhaseLink } from '../common/types';
import withOrdinalSuffix from './withOrdinalSuffix';

export default function getOriginBracketSideDesc(
  originBracketType: number,
  phaseLink: RendererPhaseLink,
) {
  if (phaseLink.type === 2) {
    return ' (Remainder)';
  }

  if (phaseLink.type === 1) {
    if (originBracketType === 1) {
      return phaseLink.originLosses === 0
        ? ' (W)'
        : ` (${withOrdinalSuffix(phaseLink.originPlacement!)})`;
    }
    if (originBracketType === 2) {
      if (phaseLink.originLosses === 0) {
        return ' (W)';
      }
      if (phaseLink.originLosses === 1) {
        return ' (L)';
      }
      return ` (${withOrdinalSuffix(phaseLink.originPlacement!)})`;
    }
    return ` (${withOrdinalSuffix(phaseLink.originPlacement!)})`;
  }

  return 'UNKNOWN';
}
