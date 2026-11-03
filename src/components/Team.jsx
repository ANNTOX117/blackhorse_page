import React from "react";

export const Team = (props) => {
	return (
		<div id="team" className="text-center">
			<div className="container">
				<div className="col-md-8 col-md-offset-2 section-title">
					<h2>Conoce al Team</h2>
					<p>Las personas detrás de cada diagnóstico.</p>
				</div>
				<div className="row">
					{props.data
						? props.data.map((d, i) => (
								<div
									key={`${d.name}-${i}`}
									className={`col-sm-6 team ${
										props.data.length === 3
											? "col-md-4"
											: "col-md-3"
									}`}
								>
									<div className="thumbnail">
										{" "}
										<img
											src={d.img}
											alt="..."
											className="team-img bhss-team-round"
										/>
										<div className="caption">
											<h4>{d.name}</h4>
											<p>{d.job}</p>
										</div>
									</div>
								</div>
						  ))
						: "loading"}
				</div>
			</div>
		</div>
	);
};
