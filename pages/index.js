import Head from "next/head";
import { useState } from "react";
import styles from "./index.module.css";

export default function Home() {
  const [PromptInput, setPromptInput] = useState("");
  const [DataInput, setDataInput] = useState("");
  const [keyValue, setKeyValue] = useState(0);
  const [result, setResult] = useState();
  // let state = {
  //   index: 0,
  // };
  // async function reload() {
  //   this.setState({
  //     index: this.state.index + 1,
  //   });
  // }
  async function onSubmit(event) {
    event.preventDefault();
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ animal: PromptInput, dataSetOne: DataInput }),
      });

      const data = await response.json();
      if (response.status !== 200) {
        throw (
          data.error ||
          new Error(`Request failed with status ${response.status}`)
        );
      }

      setResult(data.result);
      setPromptInput("");
      // setDataInput("");
    } catch (error) {
      // Consider implementing your own error handling logic here
      console.error(error);
      alert(error.message);
    }
  }

  return (
    <div>
      <Head>
        <title>Data Visualization/ Analytics through genAi</title>
        {/* <link rel="icon" href="/dog.png" /> */}
      </Head>

      <main className={styles.main}>
        {/* <img src="/dog.png" className={styles.icon} /> */}
        <h3>Data Visualization/Analytics through genAi</h3>

        <form onSubmit={onSubmit}>
          <textarea
            type="text"
            name="data-to-be-analyzed"
            placeholder="dataSet"
            value={DataInput}
            rows="12"
            cols="100"
            onChange={(e) => setDataInput(e.target.value)}
          />
          <br></br>
          <textarea
            type="text"
            name="prompt"
            placeholder="prompt here"
            value={PromptInput}
            rows="4"
            cols="60"
            onChange={(e) => setPromptInput(e.target.value)}
          />
          <br></br>
          <input type="submit" value="Analyze the input" />
          <input type="button" value="draw" />
        </form>
        <br></br>

        <button onClick={() => setKeyValue(keyValue + 1)}>Reload</button>
        <iframe
          key={keyValue}
          id="serviceFrameSend"
          src="./chart.html"
          height="500"
          width="500"
        ></iframe>
        <br></br>

        <div className={styles.result}>{result}</div>
      </main>
    </div>
  );
}
