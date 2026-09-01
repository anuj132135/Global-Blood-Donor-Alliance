
const getLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        const location = {
          type: "Point",
          coordinates: [longitude, latitude],
        };

        resolve(location);
      },
      (error) => {
        reject(error);
      }
    );
  });
};

export default getLocation;
