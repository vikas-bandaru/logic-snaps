import type { TabId } from "../../types/curriculum";

interface BottomTabsProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const TABS: readonly { id: TabId; label: string; icon: string }[] = [
  { id: "learn", label: "Learn", icon: "🗺️" },
  { id: "practice", label: "Practice", icon: "🎯" },
  { id: "badges", label: "Badges", icon: "🏅" },
];

export function BottomTabs({ activeTab, onSelectTab }: BottomTabsProps) {
  return (
    <nav className="tabs" id="tabs" aria-label="Primary">
      {TABS.map((tab) => {
        const isCurrent = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            data-tab={tab.id}
            aria-current={isCurrent ? "page" : undefined}
            data-active={isCurrent ? "true" : "false"}
            onClick={() => onSelectTab(tab.id)}
          >
            <em aria-hidden="true">{tab.icon}</em>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
