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
      issue: 'LOADING TAPE',
      bg: '#111317',
      ink: '#F4F1EA',
      accent: '#FF4D00',
      dark: true,
      duration: 2.3,
      inBar: false,
      nav: false,
      render: () => <LoadingSlide />,
    },
    {
      id: 'year',
      issue: `SIDE A // ${data.year}`,
      bg: '#111317',
      ink: '#F4F1EA',
      accent: '#FF4D00',
      dark: true,
      duration: 4.5,
      inBar: true,
      nav: true,
      render: () => <YearSlide />,
    },
    {
      id: 'intro',
      issue: `TRACK 01 // SUBJECT`,
      bg: '#F4F1EA',
      ink: '#121316',
      accent: '#FF4D00',
      dark: false,
      duration: 5.0,
      inBar: true,
      nav: true,
      render: () => <IntroSlide />,
    },
    {
      id: 'streak',
      issue: 'TRACK 02 // STREAK',
      bg: '#14171F',
      ink: '#F4F1EA',
      accent: '#C8F135',
      dark: true,
      duration: 8.0,
      inBar: true,
      nav: true,
      render: () => <StreakSlide />,
    },
    {
      id: 'commits',
      issue: 'TRACK 03 // OUTPUT',
      bg: '#F4F1EA',
      ink: '#121316',
      accent: '#2563EB',
      dark: false,
      duration: 8.0,
      inBar: true,
      nav: true,
      render: () => <CommitsSlide />,
    },
    {
      id: 'month',
      issue: 'TRACK 04 // SEASON',
      bg: '#131614',
      ink: '#F4F1EA',
      accent: '#10B981',
      dark: true,
      duration: 8.0,
      inBar: true,
      nav: true,
      render: () => <MonthSlide />,
    },
    {
      id: 'day',
      issue: 'TRACK 05 // RHYTHM',
      bg: '#EAE5DA',
      ink: '#121316',
      accent: '#FF4D00',
      dark: false,
      duration: 8.0,
      inBar: true,
      nav: true,
      render: () => <DaySlide />,
    },
  ];

  if (data.stars > 0) {
    slides.push({
      id: 'stars',
      issue: 'TRACK 06 // STARS',
      bg: '#111317',
      ink: '#F4F1EA',
      accent: '#F59E0B',
      dark: true,
      duration: 8.0,
      inBar: true,
      nav: true,
      render: () => <StarsSlide />,
    });
  }

  if (data.languages.length > 0) {
    slides.push({
      id: 'languages',
      issue: 'TRACK 07 // STACK',
      bg: '#F4F1EA',
      ink: '#121316',
      accent: '#FF4D00',
      dark: false,
      duration: 8.0,
      inBar: true,
      nav: true,
      render: () => <LanguagesSlide />,
    });
  }

  slides.push({
    id: 'summary',
    issue: `PRESSING // ${data.year}`,
    bg: '#111317',
    ink: '#F4F1EA',
    accent: '#C8F135',
    dark: true,
    duration: Infinity,
    inBar: true,
    barsOnly: true,
    nav: false,
    render: () => <SummarySlide />,
  });

  return slides;
}
