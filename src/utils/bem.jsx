import bemCn from "bem-cn";

const PREFIX = "bhss-";

const bhClass = (blockName) => bemCn(`${PREFIX}${blockName}`);

export default bhClass;
