import OpenAI from "openai";
import fs from "fs";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function (req, res) {
  if (!process.env.OPENAI_API_KEY) {
    res.status(500).json({
      error: {
        message:
          "OpenAI API key not configured, please follow instructions in README.md",
      },
    });
    return;
  }

  const prompt = req.body.animal || "";
  const dataSet = req.body.dataSetOne;
  if (prompt.trim().length === 0) {
    res.status(400).json({
      error: {
        message: "Please enter a valid prompt",
      },
    });
    return;
  }
  if (dataSet.trim().length === 0) {
    res.status(400).json({
      error: {
        message: "Please enter a valid dataSet",
      },
    });
    return;
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content:
            dataSet.trim().length !== 0 && prompt.trim().length !== 0
              ? dataSet + " " + prompt
              : "create a bar chart with data 10,20,30 in html javascript",
        },
      ],
      temperature: 0,
      max_tokens: 3000,
      top_p: 1,
      frequency_penalty: 0,
      presence_penalty: 0,
    });
    res
      .status(200)
      .json({ result: processContent(response.choices[0].message.content) });
    // processContent("response.choices[0].message.content");
  } catch (error) {
    // Consider adjusting the error handling logic for your use case
    if (error.response) {
      console.error(error.response.status, error.response.data);
      res.status(error.response.status).json(error.response.data);
    } else {
      console.error(`Error with OpenAI API request: ${error.message}`);
      res.status(500).json({
        error: {
          message: "An error occurred during your request.",
        },
      });
    }
  }
}

function processContent(responseValue) {
  // let sampleHtml =
  // '\n<!DOCTYPE html>\n<html>\n<head>\n  <title>Total Income Bar Chart</title>\n  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>\n</head>\n<body>\n  <canvas id="incomeChart"></canvas>\n\n  <script src="script.js"></script>\n</body>\n</html>\n';
  // let sampleJS =
  // "\nconst chartData = {\n  labels: ['2021', '2022', '2023'],\n  datasets: [{\n    label: 'Total Income',\n    data: [26749.24, 35474.10, 41085.40],\n    backgroundColor: 'rgba(54, 162, 235, 0.5)',\n    borderColor: 'rgba(54, 162, 235, 1)',\n    borderWidth: 1\n  }]\n};\n\nconst chartOptions = {\n  scales: {\n    y: {\n      beginAtZero: true\n    }\n  }\n};\n\nconst incomeChart = new Chart(document.getElementById('incomeChart'), {\n  type: 'bar',\n  data: chartData,\n  options: chartOptions\n});\n";
  // createFile(sampleJS, "/../../../../public/script.js");
  // createFile(sampleHtml, "/../../../../public/chart.html");
  let isHtmlIncluded = responseValue?.includes("```html");
  let isJSIncluded = responseValue?.includes("```javascript");

  if (isJSIncluded) {
    //process js and create file script.js in public folder)
    let splitJS = responseValue?.split("```javascript");
    let JSfinalOutput = splitJS[splitJS.length - 1].split("```")[0];
    //create js file
    createFile(JSfinalOutput, "/../../../../public/script.js");
  }
  if (isHtmlIncluded) {
    //process html file and create html file in public folder
    let splitHtml = responseValue?.split("```html")[1]?.split("```")[0];
    //create html chart.html file in public folder
    createFile(splitHtml, "/../../../../public/chart.html");
  }
  // let isJSIncluded_2 = responseValue.includes("```javascript","```javascript".length);
  // let splitHtml = responseValue.split("```html");
  // console.log(splitHtml);
  // let furtherSplit = splitHtml.s
  return responseValue;
}

function createFile(ContentFromParser, filePath) {
  let content = ContentFromParser;
  console.log("currentDir:  " + __dirname);
  // File path and name
  const currentFilePath = __dirname + filePath;

  // Write the HTML content to the file
  fs.writeFile(currentFilePath, content, (err) => {
    if (err) {
      console.error("Error writing HTML file:", err);
    } else {
      console.log("File created successfully! at location");
    }
  });
}

function generatePrompt(animal) {
  const capitalizedAnimal =
    animal[0].toUpperCase() + animal.slice(1).toLowerCase();
  return `Suggest three names for an animal that is a superhero.

Animal: Cat
Names: Captain Sharpclaw, Agent Fluffball, The Incredible Feline
Animal: Dog
Names: Ruff the Protector, Wonder Canine, Sir Barks-a-Lot
Animal: ${capitalizedAnimal}
Names:`;
}
