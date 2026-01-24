// App.js
import React, { useState, useEffect } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import MobileScrollHandler from './MobileScrollHandler';
import SplashScreen from './SplashScreen';
import Logo from './Logo';
import Preloader from './Preloader';

const API_URL = "https://newdashboard-c0a1fcd0db52.herokuapp.com";

const getPercentClass = (val) => {
  const num = parseFloat(val);
  if (isNaN(num)) return "";
  if (num > 0) return "positive";
  if (num < 0) return "negative";
  return "neutral";
};

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedRow, setSelectedRow] = useState(null);
  const [chartHeight, setChartHeight] = useState(300);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    function updateHeight() {
      setChartHeight(window.innerWidth <= 420 ? 420 : 750);
    }
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!Array.isArray(json)) throw new Error("Некорректный формат данных");
        setData(json);
        setSelectedRow(0);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const row = selectedRow !== null && data.length > 0 ? data[selectedRow] : null;

  const chartOptions = row
    ? {
        chart: { type: "line", height: chartHeight },
        title: { text: null },
        xAxis: {
          categories: ["Текущий день", "Вчера", "Этот день недели"],
          labels: { style: { fontSize: "12px" } },
          lineColor: "#ccc",
          tickLength: 0,
        },
        yAxis: {
          title: { text: "" },
          gridLineWidth: 1,
          min: 0,
          labels: { style: { fontSize: "12px" } },
        },
        series: [{
          name: row.name,
          data: [
            Number(row.current_day) || 0,
            Number(row.yesterday) || 0,
            Number(row.this_week_day) || 0,
          ],
          color: "#3ac28d",
          marker: { enabled: true, radius: 4 },
          lineWidth: 2,
          states: { hover: { enabled: true } }
        }],
        credits: { enabled: false },
        legend: { enabled: false },
        tooltip: { shared: true, valueDecimals: 0 }
      }
    : null;

  const handleSplashFinish = () => setShowSplash(false);

  if (showSplash) return <SplashScreen onFinish={handleSplashFinish} />;

  return (
    <div className="container">
      <div className="title">
        <span>Твой новый дашборд!</span>
        <Logo />
      </div>
      <MobileScrollHandler selectedRow={selectedRow} onBackToTable={() => {}} />
      {loading && <Preloader />}
      {error && <div className="error">{error}</div>}

      {!loading && !error && data.length > 0 && (
        <div className="content">
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th className="nameCol">Показатель</th>
                  <th>Текущий день</th>
                  <th>Вчера</th>
                  <th>Этот день недели</th>
                </tr>
              </thead>
             
<tbody>
  {/* Рендерим выбранную строку первой сразу после заголовка */}
  {selectedRow !== null && data[selectedRow] && (
    <>
      <tr
        className="top-row selected"
        onClick={() => setSelectedRow(selectedRow)}
        style={{ cursor: "pointer" }}
      >
        <td className="nameCol">{data[selectedRow].name}</td>
        <td className={`numberCell ${getPercentClass(data[selectedRow].current_day - data[selectedRow].yesterday)}`}>
          {Number(data[selectedRow].current_day).toLocaleString()}
        </td>
        <td className={`numberCell ${getPercentClass(data[selectedRow].current_day - data[selectedRow].yesterday)}`}>
          {Number(data[selectedRow].yesterday).toLocaleString()}
        </td>
        <td className={`numberCell ${getPercentClass( ((data[selectedRow].this_week_day - data[selectedRow].current_day) / data[selectedRow].current_day) * 100 )}`}>
          {data[selectedRow].this_week_day ? Number(data[selectedRow].this_week_day).toLocaleString() : "-"}
        </td>
      </tr>
      {/* Строка с графиком под выбранной строкой */}
      <tr className="chart-row">
        <td colSpan="4" className="chart-cell">
          {row && <HighchartsReact highcharts={Highcharts} options={chartOptions} />}
        </td>
      </tr>
    </>
  )}

  {/* Остальные строки, кроме выбранной */}
  {data.map((item, idx) => {
    if (idx === selectedRow) return null; // выбранная уже сверху
    const diffPercent = item.yesterday
      ? (((item.current_day - item.yesterday) / item.yesterday) * 100).toFixed(0)
      : 0;
    const percentClass = getPercentClass(diffPercent);
    const thisWeekBg =
      item.this_week_day && item.current_day
        ? parseFloat(item.this_week_day) > parseFloat(item.current_day)
          ? "cell-negative-bg"
          : parseFloat(item.this_week_day) < parseFloat(item.current_day)
          ? "cell-positive-bg"
          : ""
        : "";

    return (
      <tr
        key={idx}
        className={idx === selectedRow ? "selected" : ""}
        onClick={() => setSelectedRow(idx)}
        style={{ cursor: "pointer" }}
      >
        <td className="nameCol">{item.name}</td>
        <td className={`numberCell`}>{Number(item.current_day).toLocaleString()}</td>
        <td className={`numberCell ${percentClass}`}>{Number(item.yesterday).toLocaleString()}</td>
        <td className={`numberCell ${thisWeekBg}`}>
          {item.this_week_day ? Number(item.this_week_day).toLocaleString() : "-"}
        </td>
      </tr>
    );
  })}
</tbody>
            </table>
          </div>
        </div>
      )}
      <div className="footer">
        <p>© 2026 твой новый дашборд. Все права защищены.</p>
      </div>
    </div>
  );
}