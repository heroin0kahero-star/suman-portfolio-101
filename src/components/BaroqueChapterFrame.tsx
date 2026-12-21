import React from 'react';
import { ChapterOrnamentFrame } from './ornaments/ChapterOrnamentFrame';

interface BaroqueChapterFrameProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  showBottomDivider?: boolean;
  isFirstChapter?: boolean;
  isLastChapter?: boolean;
}

export const BaroqueChapterFrame: React.FC<BaroqueChapterFrameProps> = ({
  children,
  id,
  className = '',
  showBottomDivider = true,
  isFirstChapter = false,
  isLastChapter = false,
}) => {
  return (
    <ChapterOrnamentFrame
      id={id}
      className={className}
      showBottomDivider={showBottomDivider}
      isFirstChapter={isFirstChapter}
      isLastChapter={isLastChapter}
    >
      {children}
    </ChapterOrnamentFrame>
  );
};
