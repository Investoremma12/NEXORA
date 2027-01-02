import { createBrowserRouter } from "react-router";
import App from "./App";
import AboutPage from "../pages/AboutPage";
import LandingPage from "../pages/LandingPage";
import SignupPage from "../features/auth/SignupPage";
import SigninPage from "../features/auth/SigninPage";

export const router = createBrowserRouter([
	{ path: "/login", Component: SigninPage },
	{ path: "/signup", Component: SignupPage },
	{
		path: "/",
		Component: App,
		// The index route renders at the parent path, so LandingPage is shown at "/".
		children: [
			{ index: true, Component: LandingPage },
			{ path: "about", Component: AboutPage },
		],
	},
]);
