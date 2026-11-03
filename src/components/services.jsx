import React from "react";

export const Services = (props) => {
	const services = props.data ? props.data.slice(0, 4) : [];

	return (
		<div id="services" className="text-center">
			<div className="container">
				<div className="section-title">
					<h2>Nuestros Servicios</h2>
					<p>
						Cuatro frentes; usamos solo los que tu meta necesita. Tú
						tratas con una sola marca.
					</p>
				</div>
				<div className="row">
					{services.length
						? services.map((d, i) => (
								<div
									key={`${d.name}-${i}`}
									className="col-xs-3"
								>
									<i className={d.icon}></i>
									<div className="service-desc">
										<h3>{d.name}</h3>
										<p>{d.text}</p>
									</div>
								</div>
						  ))
						: "loading"}
				</div>
			</div>
		</div>
	);
};
