import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// بنعمله export عشان نستخدمه في الكومبوننت ونرسله للديسباتش كبارامتر ويعني انه صار هو الاكشن وبرجع القيم هاي اللي في الريتيرن وبقدر استخدمها ك اكشن
export const fetchWeatherApi = createAsyncThunk(
  "weatherApi/fetchWeather",
  async () => {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather?lat=29.5267&lon=35.0078&appid=4bc04ac7e2e9fca39a1d45e38ae58c12",
    );
    const temp_number = Math.round(response.data?.main?.temp - 273.15);
    const max_temp = Math.round(response.data?.main?.temp_max - 273.15);
    const min_temp = Math.round(response.data?.main?.temp_min - 273.15);
    const description = response.data?.weather[0].description;
    const icon = response.data?.weather[0].icon;
    if (response.data != null) {
      return {
        number: temp_number,
        description: description,
        max: max_temp,
        min: min_temp,
        icon: `https://openweathermap.org/payload/api/media/file/${icon}.png`,
      };
    }
  },
);

export const weatherApiSlice = createSlice({
  name: "weatherApi",
  initialState: {
    weatherData: {},
    isLoading: false,
  },
  reducers: {},

  extraReducers(builder) {
    builder
      .addCase(fetchWeatherApi.pending, (currentState) => {
        currentState.isLoading = true;
      })
      .addCase(fetchWeatherApi.fulfilled, (currentState,action) => {
        currentState.isLoading = false;
        currentState.weatherData = action.payload;
      })
      .addCase(fetchWeatherApi.rejected, (currentState) => {
        currentState.isLoading = false;
      });
  },
});

// Action creators are generated for each case reducer function
export const { changeResult } = weatherApiSlice.actions;

export default weatherApiSlice.reducer;
