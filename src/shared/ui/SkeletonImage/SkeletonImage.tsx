import { useCallback, useState } from "react";
import styled from "styled-components";
import { Skeleton } from "@mui/material";
import { ImageNotSupportedOutlined as BrokenIcon } from "@mui/icons-material";

// @spec platform-007

type Status = "loading" | "loaded" | "error";

const Wrapper = styled.div`
  position: relative;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.grey[100]};
`;

const Img = styled.img<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity ${({ theme }) => theme.transitions.normal};
`;

const Placeholder = styled(Skeleton)`
  && {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: none;
    border-radius: 0;
  }
`;

const ErrorState = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.grey[400]};

  & svg {
    font-size: 1.75rem;
  }
`;

export interface SkeletonImageProps {
  readonly src: string;
  readonly alt?: string;
  /** Размер, форма и позиционирование задаются родителем через styled(SkeletonImage). */
  readonly className?: string;
  readonly loading?: "lazy" | "eager";
}

/**
 * Картинка со скелетоном до загрузки файла и плавным проявлением.
 * При ошибке — серая заглушка с иконкой.
 */
export const SkeletonImage = ({ src, alt = "", className, loading = "lazy" }: SkeletonImageProps) => {
  // Статус привязан к src: при смене картинки снова показывается скелетон.
  const [state, setState] = useState<{ src: string; status: Status }>({ src, status: "loading" });
  const status: Status = state.src === src ? state.status : "loading";

  const mark = useCallback((next: Status) => setState({ src, status: next }), [src]);

  // Картинка из кеша может загрузиться до подписки на onLoad.
  const imgRef = useCallback(
    (img: HTMLImageElement | null) => {
      if (img?.complete && img.naturalWidth > 0) mark("loaded");
    },
    [mark],
  );

  return (
    <Wrapper className={className}>
      {status === "loading" && <Placeholder variant="rectangular" animation="wave" />}
      {status === "error" ? (
        <ErrorState aria-label={alt || undefined}>
          <BrokenIcon />
        </ErrorState>
      ) : (
        <Img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={loading}
          $visible={status === "loaded"}
          onLoad={() => mark("loaded")}
          onError={() => mark("error")}
        />
      )}
    </Wrapper>
  );
};
