import { SceneAFourChannels } from './SceneAFourChannels';
import { SceneBTiruchengodeNetwork } from './SceneBTiruchengodeNetwork';
import { SceneCPartnerships } from './SceneCPartnerships';
import { SceneDFiveMemberTeam } from './SceneDFiveMemberTeam';
import { SceneEBusinessPlan } from './SceneEBusinessPlan';
import { SceneFThirdPartyCounter } from './SceneFThirdPartyCounter';

interface BusinessStrategyScenesProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

export function BusinessStrategyScenes({ onJumpToBeat }: BusinessStrategyScenesProps) {
  return (
    <>
      <SceneAFourChannels onJumpToBeat={onJumpToBeat} />
      <SceneBTiruchengodeNetwork onJumpToBeat={onJumpToBeat} />
      <SceneCPartnerships onJumpToBeat={onJumpToBeat} />
      <SceneDFiveMemberTeam onJumpToBeat={onJumpToBeat} />
      <SceneEBusinessPlan onJumpToBeat={onJumpToBeat} />
      <SceneFThirdPartyCounter onJumpToBeat={onJumpToBeat} />
    </>
  );
}
