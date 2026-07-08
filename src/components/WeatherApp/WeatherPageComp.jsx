import "./WeatherPage.css";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import CloudIcon from "@mui/icons-material/Cloud";
import { useEffect, useState } from "react";
import moment from "moment/min/moment-with-locales";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { fetchWeatherApi } from "./WeatherSlice";
import CircularProgress from "@mui/material/CircularProgress";

export default function WeatherPageComp() {
  const temp = useSelector((state) => {
    return state.weather.weatherData;
  });
  const isLoading = useSelector((state) => {
    return state.weather.isLoading;
  });
  const dispatch = useDispatch();

  const { t, i18n } = useTranslation();
  const [lang, setLang] = useState("ar");
  const dateAndTime = moment().locale(lang).format("D MMMM YYYY");
  const direction = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    i18n.changeLanguage("ar");
    dispatch(fetchWeatherApi());
  }, []);

  const HandleChangeLanguage = () => {
    if (lang === "ar") {
      setLang("en");
      i18n.changeLanguage("en");
      moment().locale("en").format("D MMMM YYYY");
    } else if (lang === "en") {
      setLang("ar");
      i18n.changeLanguage("ar");
      moment().locale("ar").format("D MMMM YYYY");
    }
  };

  return (
    <>
      <Container maxWidth="sm">
        <div className="weatherapp-container">
          <div dir={direction} className="card-title">
            <h1>{t("Aqaba")}</h1>
            <p>{dateAndTime}</p>
          </div>
          <hr style={{ width: "100%" }} />
          <div dir={direction} className="mainData-panel">
            <div className="detailsInfo-panel">
              <div className="degree-panel">
                {isLoading ? <CircularProgress aria-label="Loading…" /> : ""}
                <h2>{temp.number}</h2>
                <img
                  src={temp.icon}
                  alt="degree icon description"
                  width={32}
                  height={32}
                />
              </div>
              <p>{t(temp.description)}</p>
              <p>
                {t("min")}:{temp.min} | {t("max")}:{temp.max}
              </p>
            </div>
            <div>
              <CloudIcon style={{ fontSize: 200 }} />
            </div>
          </div>
        </div>
        <Button
          variant="text"
          style={{ color: "#dbd9d9" }}
          onClick={HandleChangeLanguage}
        >
          {lang === "ar" ? "english" : "العربية"}
        </Button>
      </Container>
    </>
  );
}
