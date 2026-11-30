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
      issue: 'Preparing your edition',
      bg: '#FAF8F4',
      ink: '#16231D',
      accent: '#1E6B4B',
      dark: false,
      duration: 2.2,
      inBar: false,
      nav: false,
      render: () => <LoadingSlide />,
    },
    {
      id: 'year',
      issue: `Recap · ${data.year}`,
      bg: '#FAF8F4',
      ink: '#16231D',
      accent: '#1E6B4B',
      dark: false,
      duration: 4.4,
      inBar: true,
      nav: true,
      render: () => <YearSlide />,
    },
    {
      id: 'intro',
      issue: `@${data.username.slice(0, 14)}`,
      bg: '#E8F0EB',
      ink: '#16231D',
      accent: '#1E6B4B',
      dark: false,
      duration: 4.8,
      inBar: true,
      nav: true,
      render: () => <IntroSlide />,
    },
    {
      id: 'streak',
      issue: 'Longest streak',
      bg: '#FAF8F4',
      ink: '#16231D',
      accent: '#1E6B4B',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <StreakSlide />,
    },
    {
      id: 'commits',
      issue: 'Total commits',
      bg: '#16231D',
      ink: '#FAF8F4',
      accent: '#D95D39',
      dark: true,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <CommitsSlide />,
    },
    {
      id: 'month',
      issue: 'Peak month',
      bg: '#F5EBD6',
      ink: '#16231D',
      accent: '#D95D39',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <MonthSlide />,
    },
    {
      id: 'day',
      issue: 'Weekly rhythm',
      bg: '#E8F0EB',
      ink: '#16231D',
      accent: '#1E6B4B',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <DaySlide />,
    },
  ];

  if (data.stars > 0) {
    slides.push({
      id: 'stars',
      issue: 'Total stars',
      bg: '#FAF8F4',
      ink: '#16231D',
      accent: '#D95D39',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <StarsSlide />,
    });
  }

  if (data.languages.length > 0) {
    slides.push({
      id: 'languages',
      issue: 'Top languages',
      bg: '#FAF8F4',
      ink: '#16231D',
      accent: '#1E6B4B',
      dark: false,
      duration: 7.5,
      inBar: true,
      nav: true,
      render: () => <LanguagesSlide />,
    });
  }

  slides.push({
    id: 'summary',
    issue: `Your ${data.year} card`,
    bg: '#16231D',
    ink: '#FAF8F4',
    accent: '#E8F0EB',
    dark: true,
    duration: Infinity,
    inBar: true,
    barsOnly: true,
    nav: false,
    render: () => <SummarySlide />,
  });

  return slides;
}
