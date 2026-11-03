import React, { useState, useEffect } from "react";
import { Navigation } from "./components/navigation";
import { Header } from "./components/header";
import { Features } from "./components/features";
import { About } from "./components/about";
import { HowWeWork } from "./components/howWeWork";
import { Services } from "./components/services";
//import { Gallery } from "./components/gallery";
//import { Testimonials } from "./components/testimonials";
import { Team } from "./components/Team";
import { Cases } from "./components/cases";
import { Contact } from "./components/contact";
import { Admin } from "./components/admin";
import JsonData from "./data/data.json";
import SmoothScroll from "smooth-scroll";
import "./App.css";

export const scroll = new SmoothScroll('a[href*="#"]', {
	speed: 1000,
	speedAsDuration: true,
});

const App = () => {
	const [landingPageData, setLandingPageData] = useState({});
	useEffect(() => {
		setLandingPageData(JsonData);
	}, []);

	const isAdminRoute =
		window.location.pathname === "/admin" ||
		window.location.pathname === "/admin/" ||
		window.location.hash === "#/admin";

	if (isAdminRoute) {
		return <Admin />;
	}

	return (
		<div>
			<Navigation />
			<Header data={landingPageData.Header} />
			<Features data={landingPageData.Features} />
			<About data={landingPageData.About} />
			<HowWeWork />
			<Services data={landingPageData.Services} />
			{/* <Gallery data={landingPageData.Gallery} /> }
			<Testimonials data={landingPageData.Testimonials} />*/}
			<Cases />
			<Team data={landingPageData.Team} />
			<Contact data={landingPageData.Contact} />
		</div>
	);
};

export default App;
