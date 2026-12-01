import type { WrappedStats } from '../../lib/types';
import { SummarySlide } from '../summary/summary';
import type { StorySlideConfig } from './context';
import {
  PosterCommitsSlide,
  PosterDaySlide,
  PosterIntroSlide,
  PosterLanguagesSlide,
  PosterLoadingSlide,
  PosterMonthSlide,
  PosterStarsSlide,
  PosterStreakSlide,
  PosterYearSlide,
} from './poster/chapters';

export function buildPosterSlides(data: WrappedStats): StorySlideConfig[] {
  const slides: StorySlideConfig[] = [
    {
      id: 'loading',
      issue: 'Loading',
      bg: '#0F0F10',
      ink: '#F2EFE9',
      accent: '#E5391A',
      dark: true,
      duration: 2.0,
      inBar: false,
      nav: false,
      render: () => <PosterLoadingSlide />,
    },
    {
      id: 'year',
      issue: `Recap ${data.year}`,
      bg: '#0F0F10',
      ink: '#F2EFE9',
      accent: '#E5391A',
      dark: true,
      duration: 4.5,
      inBar: true,
      nav: true,
      render: () => <PosterYearSlide />,
    },
    {
      id: 'intro',
      issue: `@${data.username.slice(0, 14)}`,
      bg: '#F2EFE9',
      ink: '#0F0F10',
      accent: '#002FA7',
      dark: false,
      duration: 4.8,
      inBar: true,
      nav: true,
      render: () => <PosterIntroSlide />,
    },
    {
      id: 'streak',
      issue: 'Longest streak',
      bg: '#002FA7',
      ink: '#F2EFE9',
      accent: '#F7C600',
      dark: true,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <PosterStreakSlide />,
    },
    {
      id: 'commits',
      issue: 'Total commits',
      bg: '#E5391A',
      ink: '#0F0F10',
      accent: '#0F0F10',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <PosterCommitsSlide />,
    },
    {
      id: 'month',
      issue: 'Busiest month',
      bg: '#F2EFE9',
      ink: '#0F0F10',
      accent: '#E5391A',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <PosterMonthSlide />,
    },
    {
      id: 'day',
      issue: 'Top day',
      bg: '#0F0F10',
      ink: '#F2EFE9',
      accent: '#F7C600',
      dark: true,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <PosterDaySlide />,
    },
  ];

  if (data.stars > 0) {
    slides.push({
      id: 'stars',
      issue: 'Stars',
      bg: '#F7C600',
      ink: '#0F0F10',
      accent: '#0F0F10',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <PosterStarsSlide />,
    });
  }

  if (data.languages.length > 0) {
    slides.push({
      id: 'languages',
      issue: 'Top languages',
      bg: '#F2EFE9',
      ink: '#0F0F10',
      accent: '#002FA7',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <PosterLanguagesSlide />,
    });
  }

  slides.push({
    id: 'summary',
    issue: 'Summary',
    bg: '#0F0F10',
    ink: '#F2EFE9',
    accent: '#E5391A',
    dark: true,
    duration: Infinity,
    inBar: true,
    barsOnly: true,
    nav: false,
    render: () => <SummarySlide />,
  });

  return slides;
}
