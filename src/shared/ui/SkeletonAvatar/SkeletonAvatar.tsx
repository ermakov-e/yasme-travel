import { useState } from "react";
import styled from "styled-components";
import { Avatar, Skeleton } from "@mui/material";

// @spec platform-007

const Wrapper = styled.span`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  border-radius: ${({ theme }) => theme.borderRadius.full};
`;

const Placeholder = styled(Skeleton)`
  && {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
`;

export interface SkeletonAvatarProps {
  readonly src?: string;
  readonly alt?: string;
  /** Размер и рамку задаёт родитель через styled(SkeletonAvatar) — класс уходит на Avatar. */
  readonly className?: string;
  readonly children?: React.ReactNode;
}

/** Аватар со скелетоном до загрузки фото. При ошибке — стандартная заглушка MUI. */
export const SkeletonAvatar = ({ src, alt = "", className, children }: SkeletonAvatarProps) => {
  const [doneSrc, setDoneSrc] = useState<string | null>(null);
  const isLoading = Boolean(src) && doneSrc !== src;

  return (
    <Wrapper>
      <Avatar
        className={className}
        src={src}
        alt={alt}
        slotProps={{
          img: {
            onLoad: () => setDoneSrc(src ?? null),
            onError: () => setDoneSrc(src ?? null),
          },
        }}
      >
        {children}
      </Avatar>
      {isLoading && <Placeholder variant="circular" animation="wave" />}
    </Wrapper>
  );
};
