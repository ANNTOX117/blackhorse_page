import React from "react";

const renderWithBold = (text) =>
	text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
		if (part.startsWith("**") && part.endsWith("**")) {
			return <strong key={index}>{part.slice(2, -2)}</strong>;
		}

		return <React.Fragment key={index}>{part}</React.Fragment>;
	});

export const About = (props) => {
	return (
		<div id="about">
			<div className="container">
				<div className="row">
					<div className="col-xs-12 col-md-6">
						{" "}
						<img
							src="img/about.jpg"
							className="img-responsive"
							alt=""
						/>{" "}
					</div>
					<div className="col-xs-12 col-md-6">
						<div className="about-text">
							<h2>¿Quiénes somos?</h2>
							<p>
								{props.data
									? renderWithBold(props.data.paragraph)
									: "loading..."}
							</p>
							<h3>¿Por qué nosotros?</h3>
							<div className="list-style">
								<div className="col-lg-6 col-sm-6 col-xs-12">
									<ul>
										{props.data
											? props.data.Why.map((d, i) => (
													<li key={`${d}-${i}`}>
														{d}
													</li>
											  ))
											: "loading"}
									</ul>
								</div>
								<div className="col-lg-6 col-sm-6 col-xs-12">
									<ul>
										{props.data
											? props.data.Why2.map((d, i) => (
													<li key={`${d}-${i}`}>
														{d}
													</li>
											  ))
											: "loading"}
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
