import { Router } from "./router";
import FloatBar from "./controls/float-bar";
import "./App.css";

export default function App() {
	return (
		<Router>
			{(props) => (
				<main class="page content">
					{props.children}
					<FloatBar />
				</main>
			)}
		</Router>
	);
}
