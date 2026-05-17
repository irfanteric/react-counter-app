import { useState } from "react";
import "./App.css";

function App() {
	const [count, setCount] = useState(0);

	const increase = () => setCount((prev) => prev + 1);
	const decrease = () => setCount((prev) => prev - 1);
	const reset = () => setCount(0);

	return (
		<div className="app">
			<main className="card">
				<p className="eyebrow">React Counter</p>
				<h1 className="title">Count it up, count it down.</h1>
				<p className="subtitle">A simple useState demo with modern styling.</p>

				<div className="count" aria-live="polite" aria-atomic="true">
					{count}
				</div>

				<div className="actions">
					<button className="btn primary" type="button" onClick={increase}>
						Increase
					</button>
					<button className="btn ghost" type="button" onClick={decrease}>
						Decrease
					</button>
					<button className="btn subtle" type="button" onClick={reset}>
						Reset
					</button>
				</div>
			</main>
		</div>
	);
}

export default App;
