const extractArgFromDeclaration = (argumentDeclaration) =>
  argumentDeclaration.split("=")[0].trim().split(/\s+/).at(-1);

const extractArgsNames = (code) => {
  const args = code.match(/(?:const|let)\s+(\w+)\s*=\s*([^;]+)/g);
  return args ? args.map(extractArgFromDeclaration) : [];
};

const createFunction = (code, placeholder) => {
  const [first, rest] = code.split(placeholder);

  const fnBody = rest.replaceAll(/console.log\((.*?)\);/g, "return $1;");

  return new Function(...extractArgsNames(first), fnBody);
};

export default createFunction;
