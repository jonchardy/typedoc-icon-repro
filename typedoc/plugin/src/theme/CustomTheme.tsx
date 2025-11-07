import { DefaultTheme, Reflection, ReflectionFlag, ReflectionKind, Renderer, JSX, i18n } from "typedoc";

export class CustomTheme extends DefaultTheme {
  constructor(renderer: Renderer) {
    super(renderer);
    // custom icon for static methods
    (this.icons as any)[ReflectionKind.Method | ReflectionFlag.Static] = () => kindIcon("M", "var(--color-ts-method)", `Static ${i18n.kind_method()}`, true);
  }

  override getReflectionIcon(reflection: Reflection): keyof this["icons"] & (string | number) {
    if (reflection.flags.isStatic) return reflection.kind | ReflectionFlag.Static;
    return reflection.kind;
  }
}

const kindIcon = (letter: string, color: string, label: string, s: boolean) => (
  <svg class="tsd-kind-icon" viewBox="0 0 24 24" aria-label={label}>
    <rect fill="var(--color-icon-background)" stroke={color} stroke-width="1.5" x="1" y="1" width="22" height="22" rx="11" />
    <text fill="var(--color-icon-text)" x="50%" y="50%" dominant-baseline="central" text-anchor="middle">
      {letter}
    </text>
    {/* subicon for static method */}
    {s && <circle cx="19" cy="5" r="5" fill="lime" stroke="none" />}
  </svg>
);
