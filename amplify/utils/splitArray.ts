export function splitArray<T>(array: T[], numGroups: number): T[][] {
  if (numGroups <= 0) {
    throw new Error("Die Anzahl der Gruppen muss größer als 0 sein.");
  }

  const result: T[][] = [];
  const groupSize = Math.ceil(array.length / numGroups);
  let startIndex = 0;

  for (let i = 0; i < numGroups; i++) {
    const endIndex = startIndex + groupSize;
    result.push(array.slice(startIndex, endIndex));
    startIndex = endIndex;
  }

  return result;
}
