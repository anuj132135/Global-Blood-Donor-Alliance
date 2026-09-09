export const getRoadDistance = async (userLocation, requestLocation) => {
  try {
    const userLng = userLocation.coordinates[0];
    const userLat = userLocation.coordinates[1];

    const requestLng = requestLocation.coordinates[0];
    const requestLat = requestLocation.coordinates[1];

    const url =
      `https://router.project-osrm.org/route/v1/driving/` +
      `${userLng},${userLat};${requestLng},${requestLat}?overview=false`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.code !== "Ok") {
      return null;
    }

    return data.routes[0].distance / 1000;
  } catch (error) {
    console.error("OSRM Error:", error);
    return null;
  }
};