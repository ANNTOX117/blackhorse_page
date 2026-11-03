import React from "react";

export const Features = (props) => {
  return (
    <div id="features" className="text-center">
      <div className="container">
        <div className="col-md-10 col-md-offset-1 section-title">
          <h2>¿PARA QUÉ EMPRENDISTE?</h2>
          <p>
            Antes de hablar de tecnología, entendemos tu meta. Todo desarrollo
            digital debe llevar un objetivo
          </p>
        </div>
        <div className="row">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.title}-${i}`} className="col-xs-3">
                  {" "}
                  <i className={d.icon}></i>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              ))
            : "Loading..."}
        </div>
        <div className="bhss-features-banner">
          <h2>
            Emprender no es <span>autoemplearse</span>
          </h2>
          <p>
            <small>
              Si lo que ganas depende de cuántas horas trabajas, es autoempleo:
              sin vacaciones, sin aguinaldo y sin primas. Eso es lo que no
              queremos para ti.
            </small>
          </p>
        </div>
      </div>
    </div>
  );
};
