import styled from "styled-components";

// @spec platform-002

const Title = styled.h1`
  display: flex;
  flex-direction: column;
  margin: 0 0 ${({ theme }) => theme.spacing(3)};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.primary};
`;

const Muted = styled.span`
  opacity: 0.5;
`;

export interface PageTitleProps {
  /** Первая строка — акцентный цвет с прозрачностью 50%. */
  readonly lead: string;
  /** Вторая строка — акцентный цвет без прозрачности. */
  readonly title: string;
}

/** Двухстрочный заголовок вкладки: «Здесь живут ваши / общие истории». */
export const PageTitle = ({ lead, title }: PageTitleProps) => (
  <Title>
    <Muted>{lead}</Muted>
    <span>{title}</span>
  </Title>
);
