import { MobileAppShowcase } from '../../components/MobileAppShowcase';
import {
  S11_CUSTOMER_SCREENS,
  S12_RIDER_SCREENS,
  S13_HUB_SCREENS,
} from '../choreographyFull';
import { S10WebToMobile } from '../s10/S10WebToMobile';
import { CustomerAppScreens } from '../../ui/mobile/CustomerAppScreens';
import { RiderAppScreens } from '../../ui/mobile/RiderAppScreens';
import { HubStaffAppScreens } from '../../ui/mobile/HubStaffAppScreens';
import { ManagerAppScreens, SM_MANAGER_SCREENS } from '../../ui/mobile/ManagerAppScreens';

interface MobileAppScenesProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

export function MobileAppScenes({ onJumpToBeat }: MobileAppScenesProps) {
  return (
    <>
      <S10WebToMobile onJumpToBeat={onJumpToBeat} />

      <MobileAppShowcase
        sceneId="s11"
        sceneCode="S11"
        chapter="Mobile"
        lengthVh={380}
        appTitle="Customer App (Flutter M3 Preview)"
        designTag="Flutter Material 3 · Light"
        headline="Book own-local or 3rd-party parcels, check PINs, and follow every scan."
        theme="light-m3"
        screens={S11_CUSTOMER_SCREENS}
        hasHandoverTurn
        onJumpToBeat={onJumpToBeat}
        renderScreen={(idx, lp) => <CustomerAppScreens screenIndex={idx} localP={lp} />}
      />

      <MobileAppShowcase
        sceneId="s12"
        sceneCode="S12"
        chapter="Mobile"
        lengthVh={340}
        appTitle="Delivery Partner App (Preview)"
        designTag="High-Contrast Dark · Outdoor"
        headline="Built for sunlight, gloved hands, source tags, and rapid doorstep proof."
        theme="dark-rider"
        screens={S12_RIDER_SCREENS}
        onJumpToBeat={onJumpToBeat}
        renderScreen={(idx, lp) => <RiderAppScreens screenIndex={idx} localP={lp} />}
      />

      <MobileAppShowcase
        sceneId="s13"
        sceneCode="S13"
        chapter="Mobile"
        lengthVh={150}
        appTitle="Hub Staff Scanner App (Preview)"
        designTag="Rugged Light-Dense · Industrial"
        headline="High-speed dock intake with channel source tags, sorting, and dispatch."
        theme="light-rugged"
        screens={S13_HUB_SCREENS}
        onJumpToBeat={onJumpToBeat}
        renderScreen={(idx, lp) => <HubStaffAppScreens screenIndex={idx} localP={lp} />}
      />

      <MobileAppShowcase
        sceneId="sm"
        sceneCode="SM"
        chapter="Mobile"
        lengthVh={140}
        appTitle="Owner / Manager Mobile App (Preview)"
        designTag="Executive Dark · 5 Screens"
        headline="Monitor 4 channels, Tiruchengode zones, partners, and 5-member staff on the go."
        theme="dark-rider"
        screens={SM_MANAGER_SCREENS}
        onJumpToBeat={onJumpToBeat}
        renderScreen={(idx) => <ManagerAppScreens screenIndex={idx} />}
      />
    </>
  );
}
