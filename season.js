const EVENT_CONTRACT = 568;
const APPLICATION_ID = 1474;
const SEASON_CAPACITY = 64;
const eventEdition = document.body.dataset.edition === 'event';
const flightEnabled = Number.isSafeInteger(FLIGHT_CONTRACT) && FLIGHT_CONTRACT > 0 &&
  ![EVENT_CONTRACT,APPLICATION_ID].includes(FLIGHT_CONTRACT) && typeof authorizeFlight === 'function';
const CONTRACT_ID = eventEdition ? EVENT_CONTRACT : FLIGHT_CONTRACT;
