import type { WrappedStats } from '../../lib/types';
import { SummarySlide } from '../summary/summary';
import type { StorySlideConfig } from './context';
import {
  ChromaCommitsSlide,
  ChromaDaySlide,
  ChromaIntroSlide,
  ChromaLanguagesSlide,
  ChromaLoadingSlide,
  ChromaMonthSlide,
  ChromaStarsSlide,
  ChromaStreakSlide,
  ChromaYearSlide,
} from './chroma/chapters';

export function buildChromaSlides(data: WrappedStats): StorySlideConfig[] {
  const slides: StorySlideConfig[] = [
    {
      id: 'loading',
      issue: 'Loading',
      bg: '#0B0C0F',
      ink: '#F7F5F0',
      accent: '#D6FF38',
      dark: true,
      duration: 2.0,
      inBar: false,
      nav: false,
      render: () => <ChromaLoadingSlide />,
    },
    {
      id: 'year',
      issue: `Recap ${data.year}`,
      bg: '#FF3B1D',
      ink: '#0D0E12',
      accent: '#0D0E12',
      dark: false,
      duration: 4.5,
      inBar: true,
      nav: true,
      render: () => <ChromaYearSlide />,
    },
    {
      id: 'intro',
      issue: `@${data.username.slice(0, 14)}`,
      bg: '#6C2BFF',
      ink: '#F7F5F0',
      accent: '#D6FF38',
      dark: true,
      duration: 4.8,
      inBar: true,
      nav: true,
      render: () => <ChromaIntroSlide />,
    },
    {
      id: 'streak',
      issue: 'Longest streak',
      bg: '#D6FF38',
      ink: '#0D0E12',
      accent: '#0D0E12',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <ChromaStreakSlide />,
    },
    {
      id: 'commits',
      issue: 'Total commits',
      bg: '#0B0C0F',
      ink: '#F7F5F0',
      accent: '#FF4F79',
      dark: true,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <ChromaCommitsSlide />,
    },
    {
      id: 'month',
      issue: 'Busiest month',
      bg: '#FF5C1A',
      ink: '#0D0E12',
      accent: '#0D0E12',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <ChromaMonthSlide />,
    },
    {
      id: 'day',
      issue: 'Top day',
      bg: '#B8C0FF',
      ink: '#0D0E12',
      accent: '#0D0E12',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <ChromaDaySlide />,
    },
  ];

  if (data.stars > 0) {
    slides.push({
      id: 'stars',
      issue: 'Stars',
      bg: '#073B2B',
      ink: '#F7F5F0',
      accent: '#FFE169',
      dark: true,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <ChromaStarsSlide />,
    });
  }

  if (data.languages.length > 0) {
    slides.push({
      id: 'languages',
      issue: 'Top languages',
      bg: '#F7F5F0',
      ink: '#0D0E12',
      accent: '#1419FF',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <ChromaLanguagesSlide />,
    });
  }

  slides.push({
    id: 'summary',
    issue: 'Summary',
    bg: '#0B0C0F',
    ink: '#F7F5F0',
    accent: '#D6FF38',
    dark: true,
    duration: Infinity,
    inBar: true,
    barsOnly: true,
    nav: false,
    render: () => <SummarySlide />,
  });

  return slides;
}
