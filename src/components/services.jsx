import React from "react";

export const Services = (props) => {
	return (
		<div id="services" className="text-center">
			<div className="container">
				<div className="section-title">
					<h2>Nuestros Servicios</h2>
					<p>
					Ofrecemos una amplia gama de servicios para ayudarte a crecer tu negocio de e-commerce.
					</p>
				</div>
				<div className="row">
					{props.data
						? props.data.map((d, i) => (
								<React.Fragment key={`${d.name}-${i}`}>
									<div className="col-sm-6 col-md-4">
										<i className={d.icon}></i>
										<div className="service-desc">
											<h3>{d.name}</h3>
											<p>{d.text}</p>
										</div>
									</div>
									{(i + 1) % 2 === 0 && (
										<div className="clearfix visible-sm-block" />
									)}
									{(i + 1) % 3 === 0 && (
										<div className="clearfix visible-md-block visible-lg-block" />
									)}
								</React.Fragment>
						  ))
						: "loading"}
				</div>
			</div>
		</div>
	);
};
