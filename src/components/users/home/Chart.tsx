import React, { Component, useEffect, useState } from "react";
import Chart from "react-apexcharts";

import {
    barChartDataDailyTraffic,
    barChartOptionsDailyTraffic,
} from "./ChartData.tsx";

const BarChart = () => {

    {/* monday = 1 , tuesday = 2 wednessday = 3 thursday = 4 friday = 5*/}

    const barChartData = barChartDataDailyTraffic();

    return (
        <div className="my-3 p-3 bg-body rounded shadow-sm">
            <p>Employees Absent This Week</p>
            <Chart
                options={barChartOptionsDailyTraffic}
                series={barChartData}
                type="bar"
                width="80%"
                height="320px"
            />
        </div>
    );

}

export default BarChart;
