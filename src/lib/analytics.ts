import ReactGA from 'react-ga4'

const MEASUREMENT_ID = 'G-1B966D0449'

export const initializeAnalytics = () => {
  ReactGA.initialize(MEASUREMENT_ID)
}

export const trackPageView = (path: string) => {
  ReactGA.send({
    hitType: 'pageview',
    page: path,
  })
}