import type { WrappedStats } from '../../lib/types';
import { SummarySlide } from '../summary/summary';
import type { StorySlideConfig } from './context';
import { CommitsSlide } from './slides/commits';
import { DaySlide } from './slides/day';
import { IntroSlide } from './slides/intro';
import { LanguagesSlide } from './slides/languages';
import { LoadingSlide } from './slides/loading';
import { MonthSlide } from './slides/month';
import { StarsSlide } from './slides/stars';
import { StreakSlide } from './slides/streak';
import { YearSlide } from './slides/year';

export function buildStorySlides(data: WrappedStats): StorySlideConfig[] {
  const slides: StorySlideConfig[] = [
    {
      id: 'loading',
      issue: 'PRESS CALIBRATION',
      bg: '#141413',
      ink: '#F3EFE6',
      accent: '#D9F94E',
      dark: true,
      duration: 2.6,
      inBar: false,
      nav: false,
      render: () => <LoadingSlide />,
    },
    {
      id: 'year',
      issue: `RECAP // ${data.year}`,
      bg: '#F3EFE6',
      ink: '#111110',
      accent: '#E83F25',
      dark: false,
      duration: 4.2,
      inBar: true,
      nav: true,
      render: () => <YearSlide />,
    },
    {
      id: 'intro',
      issue: `SUBJECT // @${data.username.slice(0, 12)}`,
      bg: '#15803D',
      ink: '#F3EFE6',
      accent: '#D9F94E',
      dark: true,
      duration: 5.2,
      inBar: true,
      nav: true,
      render: () => <IntroSlide />,
    },
    {
      id: 'streak',
      issue: 'CHAPTER 01 // STREAK',
      bg: '#1A4BFF',
      ink: '#F3EFE6',
      accent: '#D9F94E',
      dark: true,
      duration: 10.5,
      inBar: true,
      nav: true,
      render: () => <StreakSlide />,
    },
    {
      id: 'commits',
      issue: 'CHAPTER 02 // OUTPUT',
      bg: '#F26487',
      ink: '#111110',
      accent: '#111110',
      dark: false,
      duration: 10.5,
      inBar: true,
      nav: true,
      render: () => <CommitsSlide />,
    },
    {
      id: 'month',
      issue: 'CHAPTER 03 // SEASON',
      bg: '#EAE3D2',
      ink: '#111110',
      accent: '#E83F25',
      dark: false,
      duration: 10.5,
      inBar: true,
      nav: true,
      render: () => <MonthSlide />,
    },
    {
      id: 'day',
      issue: 'CHAPTER 04 // RHYTHM',
      bg: '#B9D9C2',
      ink: '#111110',
      accent: '#1A4BFF',
      dark: false,
      duration: 10.5,
      inBar: true,
      nav: true,
      render: () => <DaySlide />,
    },
  ];

  if (data.stars > 0) {
    slides.push({
      id: 'stars',
      issue: 'CHAPTER 05 // STARS',
      bg: '#141413',
      ink: '#F3EFE6',
      accent: '#D9F94E',
      dark: true,
      duration: 10.5,
      inBar: true,
      nav: true,
      render: () => <StarsSlide />,
    });
  }

  if (data.languages.length > 0) {
    slides.push({
      id: 'languages',
      issue: 'CHAPTER 06 // STACK',
      bg: '#F3EFE6',
      ink: '#111110',
      accent: '#E83F25',
      dark: false,
      duration: 10.5,
      inBar: true,
      nav: true,
      render: () => <LanguagesSlide />,
    });
  }

  slides.push({
    id: 'summary',
    issue: `EDITIONS // ${data.year}`,
    bg: '#141413',
    ink: '#F3EFE6',
    accent: '#D9F94E',
    dark: true,
    duration: Infinity,
    inBar: true,
    barsOnly: true,
    nav: false,
    render: () => <SummarySlide />,
  });

  return slides;
}
