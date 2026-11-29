import styled, { css, useTheme, type DefaultTheme } from "styled-components";

// @spec auth-003

export type AuraVariant = keyof DefaultTheme["aura"];

type AuraLayer = DefaultTheme["aura"][AuraVariant]["layers"][number];

/**
 * Обёртка страницы с базовым цветом: режимы наложения слоёв смешиваются именно с ним.
 * Фон не ставится на контейнер слоёв — иначе multiply считался бы не от того цвета.
 */
const Backdrop = styled.div<{ $base: string }>`
  min-height: 100vh;
  background-color: ${({ $base }) => $base};
`;

/** Контейнер слоёв: прозрачный, задаёт высоту и обрезает размытые края. */
const Container = styled.div`
  position: relative;
  overflow: hidden;
  min-height: 100vh;
`;

const Layer = styled.div<{ $layer: AuraLayer }>`
  position: absolute;
  inset: 0;
  background: ${({ $layer }) => $layer.background};
  mix-blend-mode: ${({ $layer }) => $layer.blendMode};
  pointer-events: none;
  transform: translateZ(0);
  will-change: transform;

  ${({ $layer, theme }) =>
    $layer.blur &&
    css`
      filter: blur(${$layer.blur.mobile});

      ${theme.breakpoints.up("md")} {
        filter: blur(${$layer.blur.desktop});
      }
    `}
`;

/** Контент поверх слоёв; className — для раскладки контента. */
const Content = styled.div`
  position: relative;
  z-index: 1;
  min-height: 100vh;
`;

export interface AuraBackgroundProps {
  readonly variant?: AuraVariant;
  readonly children?: React.ReactNode;
  /** Уходит на обёртку контента (раскладка), а не на слои. */
  readonly className?: string;
}

/** Атмосферный фон из размытых слоёв с режимами наложения (Aura). */
export const AuraBackground = ({
  variant = "emeraldLens",
  children,
  className,
}: AuraBackgroundProps) => {
  const theme = useTheme();
  const aura = theme.aura[variant];

  return (
    <Backdrop $base={aura.base}>
      <Container>
        {/* Набор слоёв статичен — индекс как ключ безопасен */}
        {aura.layers.map((layer, index) => (
          <Layer key={index} $layer={layer} aria-hidden="true" />
        ))}
        <Content className={className}>{children}</Content>
      </Container>
    </Backdrop>
  );
};
