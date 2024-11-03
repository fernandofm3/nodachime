"use client";

import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const RatingChart = ({ ratingFrequencies }) => {
    // Processes `ratingFrequencies` to group ratings from 1 to 10
    const aggregatedRatings = Array.from({ length: 10 }, (_, i) => {
        const lowerBound = i * 2 + 1;
        const upperBound = i * 2 + 2;
        const lowerCount = parseInt(ratingFrequencies[lowerBound] || 0, 10);
        const upperCount = parseInt(ratingFrequencies[upperBound] || 0, 10);
        return lowerCount + upperCount;
    });

    const labels = Array.from({ length: 10 }, (_, i) => (i + 1).toString()); // ['1', '2', ... '10']

    const data = {
        labels,
        datasets: [
            {
                label: "Number of Users",
                data: aggregatedRatings,
                backgroundColor: "rgba(75, 192, 192, 0.6)",
                borderColor: "rgba(75, 192, 192, 1)",
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { position: "top" },
            title: {
                display: false,
                text: "User Ratings Distribution",
            },
            tooltip: {
                callbacks: { label: (context) => `Users: ${context.raw}` },
            },
        },
        // scales: {
        //     x: {
        //         display: true,
        //         title: { display: true, text: "Rating (1 to 10)" },
        //         font: { size: 16 },
        //     },
        //     y: {
        //         beginAtZero: true,
        //         title: { display: true, text: "Number of Users" },
        //         ticks: { stepSize: 1 },
        //     },
        // },
    };

    return (
        // <div className="border border-info-subtle rounded p-3">
        <div className="">
            <h4>User Ratings</h4>
            <p className="text-white-50">
                This chart shows how many users voted for each rating from 1 to
                10.
            </p>
            <Bar data={data} options={options} />
            <p className="text-center mt-3">
                <i className="bi bi-star-fill me-2"></i>
                Rating from 1 to 10
            </p>
        </div>
    );
};

export default RatingChart;
