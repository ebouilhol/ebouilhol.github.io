/** Educational, liquid-water Magnus model (EPA) and Espy LCL (Romps 2017).
 * LCL is a lifting distance in metres from the parcel's starting level.
 * This bounded demonstration does not predict observed cloud cover or weather.
 */
export function airState({ temperature, humidity } = {}) {
  if (!Number.isFinite(temperature) || temperature < 5 || temperature > 35) {
    throw new RangeError('La température doit être comprise entre 5 et 35 °C.');
  }
  if (!Number.isFinite(humidity) || humidity < 30 || humidity > 100) {
    throw new RangeError('L’humidité relative doit être comprise entre 30 et 100 %.');
  }
  const a = 17.625;
  const b = 243.04;
  const gamma = Math.log(humidity / 100) + (a * temperature) / (b + temperature);
  const dewPoint = humidity === 100 ? temperature : (b * gamma) / (a - gamma);
  return {
    temperature,
    humidity,
    dewPoint,
    lcl: Math.max(0, 125 * (temperature - dewPoint)),
    belowFreezing: dewPoint < 0,
  };
}
