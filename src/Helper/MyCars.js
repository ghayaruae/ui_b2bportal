
const getCurrentVehicleType = () => {
    return Number(localStorage.getItem("vehicle_type") || 0);
};

const getAllGarageCars = () => {
    try {
        const cars = JSON.parse(localStorage.getItem("cars") || "[]");
        return Array.isArray(cars) ? cars : [];
    } catch (error) {
        return [];
    }
};

const saveAllGarageCars = (cars) => {
    localStorage.setItem("cars", JSON.stringify(cars));
};

/* =========================================
   ADD VEHICLE TO GARAGE
========================================= */
const AddToGarage = (CarInfo, vehicleType = getCurrentVehicleType()) => {
    const cars = getAllGarageCars();
    const type = Number(vehicleType);

    const carExists = cars.some(
        (car) =>
            String(car.PC_ID) === String(CarInfo.PC_ID) &&
            Number(car.vehicle_type) === type
    );

    if (carExists) return GetGarages(type);

    const updatedCars = cars.map((car) =>
        Number(car.vehicle_type) === type
            ? { ...car, selected: 0 }
            : car
    );

    const typeCars = updatedCars.filter(
        (car) => Number(car.vehicle_type) === type
    );

    if (typeCars.length >= 5) {
        const oldestCar = typeCars[0];

        const index = updatedCars.findIndex(
            (car) =>
                String(car.PC_ID) === String(oldestCar.PC_ID) &&
                Number(car.vehicle_type) === type
        );

        if (index !== -1) updatedCars.splice(index, 1);
    }

    updatedCars.push({
        ...CarInfo,
        VIN: "",
        saved: 0,
        selected: 1,
        vehicle_type: type,
    });

    saveAllGarageCars(updatedCars);

    return GetGarages(type);
};

/* =========================================
   GET GARAGE VEHICLES
========================================= */
const GetGarages = (vehicleType = getCurrentVehicleType()) => {
    const cars = getAllGarageCars();

    return cars.filter(
        (car) => Number(car.vehicle_type) === Number(vehicleType)
    );
};

/* =========================================
   SELECT VEHICLE BY INDEX
========================================= */
const SelectCarGarage = async (
    index,
    vehicleType = getCurrentVehicleType()
) => {
    const cars = getAllGarageCars();
    const type = Number(vehicleType);

    let currentIndex = 0;

    const updatedCars = cars.map((car) => {
        if (Number(car.vehicle_type) !== type) return car;

        const selected = currentIndex === index;
        currentIndex++;

        return { ...car, selected: selected ? 1 : 0 };
    });

    saveAllGarageCars(updatedCars);

    return GetGarages(type);
};

/* =========================================
   SELECT VEHICLE BY PC_ID
========================================= */
const SelectCarGarageByPCID = async (
    PC_ID,
    vehicleType = getCurrentVehicleType()
) => {
    const cars = getAllGarageCars();
    const type = Number(vehicleType);

    const updatedCars = cars.map((car) => {
        if (Number(car.vehicle_type) !== type) return car;

        return {
            ...car,
            selected: String(car.PC_ID) === String(PC_ID) ? 1 : 0,
        };
    });

    saveAllGarageCars(updatedCars);

    return GetGarages(type);
};

/* =========================================
   REMOVE VEHICLE
========================================= */
const RemoveCarGarage = async (
    PC_ID,
    vehicleType = getCurrentVehicleType()
) => {
    const cars = getAllGarageCars();
    const type = Number(vehicleType);

    const updatedCars = cars.filter(
        (car) =>
            !(
                String(car.PC_ID) === String(PC_ID) &&
                Number(car.vehicle_type) === type
            )
    );

    saveAllGarageCars(updatedCars);

    return GetGarages(type);
};

/* =========================================
   CLEAR GARAGE
========================================= */
const ClearGarage = async (
    vehicleType = getCurrentVehicleType()
) => {
    const cars = getAllGarageCars();
    const type = Number(vehicleType);

    const updatedCars = cars.filter(
        (car) => Number(car.vehicle_type) !== type
    );

    saveAllGarageCars(updatedCars);

    return true;
};

export {
    AddToGarage,
    GetGarages,
    ClearGarage,
    SelectCarGarage,
    RemoveCarGarage,
    SelectCarGarageByPCID,
};
