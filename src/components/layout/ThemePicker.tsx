import type { ThemeId } from "../../types/curriculum";

interface ThemePickerProps {
  theme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
}

const THEME_OPTIONS: readonly { id: ThemeId; label: string }[] = [
  { id: "kids", label: "Kids" },
  { id: "classic", label: "Classic" },
  { id: "grown", label: "Grown-ups" },
];

export function ThemePicker({ theme, onSelectTheme }: ThemePickerProps) {
  return (
    <div className="stylepick" role="group" aria-label="Choose your style">
      <span className="stylepick-label">Style</span>
      <div className="stylepick-seg">
        {THEME_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            data-th={option.id}
            aria-pressed={theme === option.id}
            onClick={() => onSelectTheme(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
