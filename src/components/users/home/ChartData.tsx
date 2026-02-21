import { useState, useEffect } from 'react';
import api from '../../../service';
import isDateInThisWeek from "../../common/isDateInThisWeek"

export const barChartDataDailyTraffic = () => {

  const [mon, setMon] = useState(0);
  const [tue, setTue] = useState(0);
  const [wed, setWed] = useState(0);
  const [thu, setThu] = useState(0);
  const [fri, setFri] = useState(0);
  let ignore = false;

  useEffect(() => {
    const fetchData = async () => {
      const data = await api.getData('api/absences');
      if (data.status === 401) {
        console.log({ message: data.error });
      } else {
        // Categorize dates into days
        data["hydra:member"].forEach((item) => {
          const startDate = new Date(item.start);
          const endDate = new Date(item.finish);
          for (let current = startDate; current <= endDate; current.setDate(current.getDate() + 1)) {
            if (isDateInThisWeek(current)) {
              const dayOfWeek = current.getDay();
              switch (dayOfWeek) {
                case 1: // Monday
                  setMon((prevMon) => prevMon + 1);
                  break;
                case 2: // Tuesday
                  setTue((prevTue) => prevTue + 1);
                  break;
                case 3: // Wednesday
                  setWed((prevWed) => prevWed + 1);
                  break;
                case 4: // Thursday
                  setThu((prevThu) => prevThu + 1);
                  break;
                case 5: // Friday
                  setFri((prevFri) => prevFri + 1);
                  break;
                default:
                  break;
              }
            }
          }
        });
      }
    };
    if (!ignore) {
      fetchData();
      ignore = true;
    }

  }, []); // Empty dependency array means this effect runs once on mount


  const barChartDataDailyTraffic = [
    {
      name: 'Todays Absence',
      data: [mon, tue, wed, thu, fri],
    },
  ];

  return barChartDataDailyTraffic; // Export the barChartDataDailyTraffic array
};

export const barChartOptionsDailyTraffic = {
  chart: {
    toolbar: {
      show: false
    }
  },

  tooltip: {
    style: {
      fontSize: "12px",
      fontFamily: undefined
    },
    onDatasetHover: {
      style: {
        fontSize: "12px",
        fontFamily: undefined
      }
    },
    theme: "dark"
  },

  xaxis: {
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    show: true,
    labels: {
      show: true,
      style: {
        colors: "#A3AED0",
        fontSize: "14px",
        fontWeight: "500"
      }
    },
    axisBorder: {
      show: true
    },
    axisTicks: {
      show: true
    }
  },

  yaxis: {
    show: true,
    color: "black",
    labels: {
      show: true,
      style: {
        colors: "#CBD5E0",
        fontSize: "14px"
      }
    },
    axisBorder: {
      show: true
    },
    axisTicks: {
      show: true
    }
  },
  grid: {
    show: false,
    strokeDashArray: 5,
    yaxis: {
      lines: {
        show: true
      }
    },
    xaxis: {
      lines: {
        show: false
      }
    }
  },
  fill: {
    type: "gradient",
    gradient: {
      type: "vertical",
      shadeIntensity: 1,
      opacityFrom: 0.7,
      opacityTo: 0.9,
      colorStops: [
        [
          {
            offset: 0,
            color: "#4318FF",
            opacity: 1
          },
          {
            offset: 100,
            color: "rgba(67, 24, 255, 1)",
            opacity: 0.28
          }
        ]
      ]
    }
  },
  dataLabels: {
    enabled: true
  },
  plotOptions: {
    bar: {
      borderRadius: 10,
      columnWidth: "40px"
    }
  }
};