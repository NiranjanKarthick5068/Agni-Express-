import { DashboardShowcase } from '../../components/DashboardShowcase';
import { CustomerWebsiteUI } from '../../ui/web/CustomerWebsiteUI';
import { CustomerDashboardUI } from '../../ui/web/CustomerDashboardUI';
import { SellerWorkspaceUI } from '../../ui/web/SellerWorkspaceUI';
import { AdminDashboardUI } from '../../ui/web/AdminDashboardUI';
import { OperationsManagerUI } from '../../ui/web/OperationsManagerUI';
import { HubManagerUI } from '../../ui/web/HubManagerUI';
import { SupportWorkspaceUI } from '../../ui/web/SupportWorkspaceUI';

interface WebWorkspaceScenesProps {
  onJumpToBeat: (sceneId: string, progress: number) => void;
}

export function WebWorkspaceScenes({ onJumpToBeat }: WebWorkspaceScenesProps) {
  return (
    <>
      <DashboardShowcase
        sceneId="s03"
        sceneCode="S03"
        chapter="Web"
        lengthVh={220}
        headline="Instant public tracking, zero friction."
        subline="Customers look up AGX-DEMO-240117, inspect live milestones, and sign straight into their workspace."
        url="https://agniexpress.demo/track"
        roleBadge="Public Website"
        onJumpToBeat={onJumpToBeat}
        beats={[
          { label: 'Hero Load', start: 0.0, end: 0.2, cursor: { xPct: 24, yPct: 42 } },
          { label: 'Type Tracking ID', start: 0.2, end: 0.45, cursor: { xPct: 36, yPct: 58, clicking: true } },
          { label: 'Live Timeline', start: 0.45, end: 0.85, cursor: { xPct: 68, yPct: 48 } },
          { label: 'Sign In', start: 0.85, end: 1.0, cursor: { xPct: 92, yPct: 8, clicking: true } },
        ]}
        renderContent={(p, _beat, isStatic) => (
          <CustomerWebsiteUI
            p={p}
            isStatic={isStatic}
            onSignInJump={() => onJumpToBeat('s04', 0.04)}
          />
        )}
      />

      <DashboardShowcase
        sceneId="s04"
        sceneCode="S04"
        chapter="Web"
        lengthVh={180}
        headline="Every order and booking in one place."
        subline="Saved addresses, live tracking drawers, and instant parcel booking synced to the shared ledger."
        url="https://agniexpress.demo/customer/dashboard"
        roleBadge="Customer Dashboard"
        onJumpToBeat={onJumpToBeat}
        beats={[
          { label: 'KPIs & List', start: 0.0, end: 0.3, cursor: { xPct: 42, yPct: 40 } },
          { label: 'Tracking Drawer', start: 0.3, end: 0.55, cursor: { xPct: 72, yPct: 45, clicking: true } },
          { label: 'Book Parcel', start: 0.55, end: 0.9, cursor: { xPct: 58, yPct: 62 } },
          { label: 'Confirmed', start: 0.9, end: 1.0, cursor: { xPct: 82, yPct: 78, clicking: true } },
        ]}
        renderContent={(p, _beat, isStatic) => <CustomerDashboardUI p={p} isStatic={isStatic} />}
      />

      <DashboardShowcase
        sceneId="s05"
        sceneCode="S05"
        chapter="Web"
        lengthVh={170}
        headline="Built for high-volume merchant shipping."
        subline="Bulk CSV validation, one-click pickup scheduling, return approvals, and COD visibility."
        url="https://agniexpress.demo/seller/workspace"
        roleBadge="Seller Workspace"
        onJumpToBeat={onJumpToBeat}
        beats={[
          { label: 'Overview', start: 0.0, end: 0.2, cursor: { xPct: 26, yPct: 30 } },
          { label: 'CSV Validate', start: 0.2, end: 0.45, cursor: { xPct: 48, yPct: 58, clicking: true } },
          { label: 'Request Pickup', start: 0.45, end: 0.65, cursor: { xPct: 84, yPct: 12, clicking: true } },
          { label: 'Return & Report', start: 0.65, end: 1.0, cursor: { xPct: 78, yPct: 62 } },
        ]}
        renderContent={(p, _beat, isStatic) => <SellerWorkspaceUI p={p} isStatic={isStatic} />}
      />

      <DashboardShowcase
        sceneId="s06"
        sceneCode="S06"
        chapter="Web"
        lengthVh={240}
        headline="Full network oversight from one control tower."
        subline="Live shipment filtering, KYC verification, rider dispatch, hub loads, COD ledgers, and executive analytics."
        url="https://agniexpress.demo/admin/overview"
        roleBadge="Admin Dashboard"
        onJumpToBeat={onJumpToBeat}
        beats={[
          { label: 'Metrics', start: 0.0, end: 0.15, cursor: { xPct: 45, yPct: 22 } },
          { label: 'Filter Table', start: 0.15, end: 0.35, cursor: { xPct: 68, yPct: 36, clicking: true } },
          { label: 'Users & KYC', start: 0.35, end: 0.5, cursor: { xPct: 14, yPct: 30, clicking: true } },
          { label: 'Assign R-07', start: 0.5, end: 0.68, cursor: { xPct: 42, yPct: 58, clicking: true } },
          { label: 'Hubs & COD', start: 0.68, end: 0.82, cursor: { xPct: 14, yPct: 48 } },
          { label: 'Reports', start: 0.82, end: 1.0, cursor: { xPct: 66, yPct: 54 } },
        ]}
        renderContent={(p, _beat, isStatic) => <AdminDashboardUI p={p} isStatic={isStatic} />}
      />

      <DashboardShowcase
        sceneId="s07"
        sceneCode="S07"
        chapter="Web"
        lengthVh={170}
        headline="Keep every route moving on schedule."
        subline="Monitor corridor riders live, balance hub queues, and schedule failed-stop reattempts instantly."
        url="https://agniexpress.demo/operations/monitor"
        roleBadge="Operations Manager"
        onJumpToBeat={onJumpToBeat}
        beats={[
          { label: 'Status Board', start: 0.0, end: 0.2, cursor: { xPct: 32, yPct: 28 } },
          { label: 'Hub Queues', start: 0.2, end: 0.45, cursor: { xPct: 36, yPct: 72 } },
          { label: 'Live Rider Map', start: 0.45, end: 0.75, cursor: { xPct: 44, yPct: 52 } },
          { label: 'Reattempt & CSV', start: 0.75, end: 1.0, cursor: { xPct: 80, yPct: 78, clicking: true } },
        ]}
        renderContent={(p, _beat, isStatic) => <OperationsManagerUI p={p} isStatic={isStatic} />}
      />

      <DashboardShowcase
        sceneId="s08"
        sceneCode="S08"
        chapter="Web"
        lengthVh={170}
        headline="Scan, sort, seal — zero blind spots on the hub floor."
        subline="Every barcode scan updates origin status, assigns Coimbatore lane CBE-04, and logs exceptions with evidence."
        url="https://agniexpress.demo/hub/chennai-origin"
        roleBadge="Hub Manager"
        onJumpToBeat={onJumpToBeat}
        beats={[
          { label: 'Intake Scan', start: 0.0, end: 0.3, cursor: { xPct: 66, yPct: 12, clicking: true } },
          { label: 'Sort Lane CBE-04', start: 0.3, end: 0.55, cursor: { xPct: 22, yPct: 68 } },
          { label: 'Seal Manifest', start: 0.55, end: 0.75, cursor: { xPct: 86, yPct: 12, clicking: true } },
          { label: 'Damage Report', start: 0.75, end: 1.0, cursor: { xPct: 78, yPct: 66 } },
        ]}
        renderContent={(p, _beat, isStatic) => <HubManagerUI p={p} isStatic={isStatic} />}
      />

      <DashboardShowcase
        sceneId="s09"
        sceneCode="S09"
        chapter="Web"
        lengthVh={130}
        headline="Resolve issues beside the live scan record."
        subline="Support agents see the exact hub or delivery event beside every ticket — ready to reply, escalate, or close."
        url="https://agniexpress.demo/support/tickets"
        roleBadge="Support Workspace"
        onJumpToBeat={onJumpToBeat}
        beats={[
          { label: 'Open Ticket', start: 0.0, end: 0.3, cursor: { xPct: 20, yPct: 30, clicking: true } },
          { label: 'Assign & Reply', start: 0.3, end: 0.6, cursor: { xPct: 68, yPct: 64 } },
          { label: 'Escalate & Resolve', start: 0.6, end: 1.0, cursor: { xPct: 88, yPct: 14, clicking: true } },
        ]}
        renderContent={(p, _beat, isStatic) => <SupportWorkspaceUI p={p} isStatic={isStatic} />}
      />
    </>
  );
}
