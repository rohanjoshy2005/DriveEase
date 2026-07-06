const STORAGE_KEY = "driveease_cars";

export const initializeCars = (defaultCars) => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultCars));
  }
};

export const getCars = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

export const saveCars = (cars) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
};

export const addCar = (car) => {
  const cars = getCars();

  cars.unshift(car);

  saveCars(cars);
};

export const updateCar = (updatedCar) => {
  const cars = getCars().map((car) =>
    car.id === updatedCar.id ? updatedCar : car
  );

  saveCars(cars);
};

export const deleteCar = (id) => {
  const cars = getCars().filter((car) => car.id !== id);

  saveCars(cars);
};

export const resetCars = (defaultCars) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultCars));
};