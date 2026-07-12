import * as Sentry from '@sentry/astro';

Sentry.init({
  dsn: 'https://53c4a362ddd459df60592c304417d288@o4511723136679936.ingest.us.sentry.io/4511723143168000',
  dataCollection: {
    // To disable sending user data and HTTP bodies, uncomment the lines below. For more info visit:
    // https://docs.sentry.io/platforms/javascript/guides/astro/configuration/options/#dataCollection
    // userInfo: false,
    // httpBodies: [],
  },
});
