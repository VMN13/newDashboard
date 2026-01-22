
import React, { useState, useEffect } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const API_URL = "https://newdashboard-62be32282d40.herokuapp.com/get.data.php"; // замените на полный URL, если нужно

const getPercentClass = (val) => {
  const num = parseFloat(val);
  if (isNaN(num)) return "";
  if (num > 0) return "positive";
  if (num < 0) return "negative";
  return "";
};

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedRow, setSelectedRow] = useState(null);
  const [chartHeight, setChartHeight] = useState(300);

  // Динамический расчет высоты графика для iPhone и маленьких экранов
  useEffect(() => {
    function updateHeight() {
      if (window.innerWidth <= 420) {
        setChartHeight(420);
      } else {
        setChartHeight(635);
      }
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

  const row =
    selectedRow !== null && data.length > 0 ? data[selectedRow] : null;

  const chartOptions = row
    ? {
        chart: { type: "line", height: chartHeight },
        title: { text: "" },
        xAxis: {
          categories: ["Текущий день", "Вчера", "Этот день недели"],
          labels: { style: { fontSize: "13px" } },
        },
        yAxis: { min: 0, title: { text: "" } },
        series: [
          {
            name: row.name,
            data: [
              parseFloat(row.current_day) || 0,
              parseFloat(row.yesterday) || 0,
              parseFloat(row.this_week_day) || 0,
            ],
            color: "#2f7ed8",
            marker: { enabled: true },
            lineWidth: 2,
            showInLegend: false,
          },
        ],
        credits: { enabled: false },
        legend: { enabled: false },
        tooltip: {
          shared: true,
          valueDecimals: 0,
        },
      }
    : null;

  const getCellBackground = (val, reference) => {
    const v = parseFloat(val);
    const r = parseFloat(reference);
    if (isNaN(v) || isNaN(r)) return "";
    if (v > r) return "cell-positive-bg";
    if (v < r) return "cell-negative-bg";
    return "";
  };

  return (
    <div className="container">
      <h1 className="title">Твой новый дашборд!</h1>

      {loading && <div className="loader">Загрузка данных...</div>}
      {error && <div className="error">{error}</div>}

      {!loading && !error && (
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
                {data.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      style={{ textAlign: "center", padding: "12px" }}
                    >
                      Нет данных для отображения
                    </td>
                  </tr>
                ) : (
                  data.map((item, idx) => {
                    const isSelected = idx === selectedRow;
                    const diffPercent = item.yesterday
                      ? (
                          ((item.current_day - item.yesterday) /
                            item.yesterday) *
                          100
                        ).toFixed(0)
                      : 0;
                    const percentClass = getPercentClass(diffPercent);
                    const thisWeekBg =
                      item.this_week_day && item.current_day
                        ? parseFloat(item.this_week_day) >
                          parseFloat(item.current_day)
                          ? "cell-negative-bg"
                          : parseFloat(item.this_week_day) <
                              parseFloat(item.current_day)
                            ? "cell-positive-bg"
                            : ""
                        : "";

                    return (
                      <tr
                        key={idx}
                        onClick={() => setSelectedRow(idx)}
                        className={isSelected ? "selected" : ""}
                      >
                        <td className="nameCol">{item.name}</td>
                        <td>{Number(item.current_day).toLocaleString()}</td>
                        <td>{Number(item.yesterday).toLocaleString()}</td>
                        <td className={`${percentClass} ${thisWeekBg}`}>
                          {item.this_week_day
                            ? Number(item.this_week_day).toLocaleString()
                            : "-"}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="chart">
            {row ? (
              <HighchartsReact highcharts={Highcharts} options={chartOptions} />
            ) : (
              <div className="noSelection">
                Выберите строку для отображения графика
              </div>
            )}
          </div>
        </div>
      )}
      <div className="footer">
        <p>© 2026 твой новый дашборд. Все права защищены.</p>
      </div>
    </div>
  );
}
