const calculateDistance = (latuser1, lonuser1, latuser2, lonuser2) => {
  const R = 6371;

  const dLat = ((latuser2 - latuser1) * Math.PI) / 180;
  const dLon = ((lonuser2 - lonuser1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((latuser1 * Math.PI) / 180) *
      Math.cos((latuser2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

// const distance = calculateDistance(26.4499, 80.3319, 26.8467, 80.9462);

// console.log(`${distance.toFixed(2)} km`);

export default calculateDistance;
