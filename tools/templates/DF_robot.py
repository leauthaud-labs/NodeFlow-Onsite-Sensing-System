# DF_robot.py
# sensor: Soil moisture capacitive sensor (such as the DFRobot SEN0308)

air_val = 500  # Air value: the raw reading with the probe dry, in open air. It differs between probes, usually about 440 to 560 on a 5 V board. Measure it, do not assume it.  # min: 0  max: 1023
water_val = 0  # Water value: the raw reading with the probe standing in water. Usually close to 0 on a 5 V board. Measure it, do not assume it.  # min: 0  max: 1023
fc = 0.3  # Field capacity: The amount of water that remains in the soil after all the excess water at saturation has been drained.  # min: 0  max: 1
wp = 0.1  # Wilting point: when plants take up all the available water for a given soil and it dries out to the point where it cannot supply any water to keep plants from dying  # min: 0  max: 1
k = 6.1  # k: calibration scaling factor, fitted by matching gravimetric samples to the sensor. The default spreads a typical probe across 0 to about 50 % volumetric water, but it is soil specific and should be calibrated.  # min: 0  max: 10
air_val_min = 0  # Air value: raw reading in open air  # min: 0  max: 0
air_val_max = 500  # Air value: raw reading in open air  # min: 0  max: 1023
water_val_min = 0  # Water value: the raw reading with the probe standing in water, shown as 100 % (wet). Usually close to 0 on a 5 V board. Measure it, do not assume it.  # min: 0  max: 1023
a = 275  # Readings above this value show "Very dry". Readings between this value and the lower threshold show "Dry".  # min: 0  max: 1023
b = 80  # Readings below this value show "Wet". Readings between the upper threshold and this value show "Dry".  # min: 0  max: 1023
shallow = 15  # The depth of the sensor closest to the surface.  # min: 0  max: 200
deep = 40  # The depth of the sensor deepest in the soil.  # min: 0  max: 200
threshold = 200  # The threshold for the front arrival.  # min: 0  max: 1023

# supported outputs:
#   - Raw Value (ADC)  # inputs: air_val_min
#   - Raw Value (%)  # inputs: air_val_max, water_val_min  # equation: (X-min)/(max-min)*100
#   - Thresholds  # inputs: a, b  # equation: x > a → 'Too a' x > b → 'v ab' → 'good'
#   - Wetting Front  # inputs: shallow, deep, threshold
#   - Volumetric Soil Moisture  # inputs: air_val, water_val, FC, WP  # equation: 1/k*ln(V-water_val)/(air_val-water_val)
#   - Vertical Flow Rate  # inputs: shallow, deep, threshold
#   - Total Available Water  # inputs: air_val, water_val, FC, WP  # equation: soil_moisture-WP*100/(FC-WP)


def read(raw_value: float) -> dict:
    result = {}
    return result


if __name__ == "__main__":
    test_raw = 512
    output   = read(test_raw)
    print(f"Sensor : Soil moisture capacitive sensor (such as the DFRobot SEN0308)")
    print(f"Raw    : {test_raw}")
    print(f"Output : {output}")
