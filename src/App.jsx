import React, { useState, useEffect } from "react";
import { Navigation } from "./components/navigation";
import { Header } from "./components/header";
import { Features } from "./components/features";
import { About } from "./components/about";
import { Services } from "./components/services";
//import { Gallery } from "./components/gallery";
//import { Testimonials } from "./components/testimonials";
import { Team } from "./components/Team";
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

	const phoneDigits = landingPageData?.Contact?.phone
		? landingPageData.Contact.phone.replace(/\D/g, "")
		: "";
	const whatsappHref = phoneDigits
		? `https://wa.me/${phoneDigits}`
		: "https://wa.me/";

	return (
		<div>
			<Navigation />
			<Header data={landingPageData.Header} />
			<Features data={landingPageData.Features} />
			<About data={landingPageData.About} />
			<Services data={landingPageData.Services} />
			{/* <Gallery data={landingPageData.Gallery} /> }
			<Testimonials data={landingPageData.Testimonials} />*/}
			<Team data={landingPageData.Team} />
			<Contact data={landingPageData.Contact} />
			<a
				className="bhss-whatsapp-float"
				href={whatsappHref}
				target="_blank"
				rel="noreferrer"
				aria-label="WhatsApp"
			>
				<i className="fa fa-whatsapp" aria-hidden="true"></i>
			</a>
		</div>
	);
};

export default App;
