import { useCallback, useState } from "react";
import styled from "styled-components";
import { Skeleton } from "@mui/material";
import { ImageNotSupportedOutlined as BrokenIcon } from "@mui/icons-material";

// @spec platform-007
// @spec photos-003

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

/** Размытое превью (ThumbHash): маленькое изображение, растянутое на ячейку. */
const PlaceholderImg = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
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
  /** Варианты размеров: «url 200w, url 400w». */
  readonly srcSet?: string;
  readonly sizes?: string;
  /** data URL размытого превью; если есть — показывается вместо скелетона. */
  readonly placeholder?: string;
  readonly fetchPriority?: "high" | "low" | "auto";
}

/**
 * Картинка со скелетоном до загрузки файла и плавным проявлением.
 * При ошибке — серая заглушка с иконкой.
 */
export const SkeletonImage = ({
  src,
  alt = "",
  className,
  loading = "lazy",
  srcSet,
  sizes,
  placeholder,
  fetchPriority,
}: SkeletonImageProps) => {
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
      {status === "loading" &&
        (placeholder ? (
          <PlaceholderImg src={placeholder} alt="" aria-hidden />
        ) : (
          <Placeholder variant="rectangular" animation="wave" />
        ))}
      {status === "error" ? (
        <ErrorState aria-label={alt || undefined}>
          <BrokenIcon />
        </ErrorState>
      ) : (
        <Img
          ref={imgRef}
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          $visible={status === "loaded"}
          onLoad={() => mark("loaded")}
          onError={() => mark("error")}
        />
      )}
    </Wrapper>
  );
};
