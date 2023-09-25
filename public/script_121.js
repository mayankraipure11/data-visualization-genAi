var ctx = document.getElementById("myChart").getContext("2d");

// Define the data for the chart
var data = {
  labels: ["Data 1", "Data 2", "Data 3"],
  datasets: [
    {
      label: "Bar Chart",
      data: [10, 20, 30],
      backgroundColor: "rgba(54, 162, 235, 0.5)", // Set the color of the bars
      borderColor: "rgba(54, 162, 235, 1)", // Set the border color of the bars
      borderWidth: 1, // Set the border width of the bars
    },
  ],
};

// Create the bar chart
var myChart = new Chart(ctx, {
  type: "bar",
  data: data,
  options: {
    scales: {
      y: {
        beginAtZero: true, // Start the y-axis at 0
      },
    },
  },
});
