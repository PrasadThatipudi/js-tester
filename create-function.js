const extractArgFromDeclaration = (argumentDeclaration) =>
  argumentDeclaration.split("=")[0].trim().split(/\s+/).at(-1);

const extractArgsNames = (code) => {
  const args = code.match(/(?:const|let)\s+(\w+)\s*=\s*([^;]+)/g);
  return args ? args.map(extractArgFromDeclaration) : [];
};

const createFunction = (code, placeholder) => {
  const [first, rest] = code.split(placeholder);

  const output = [];

  const registerOutput = (outputValue) => output.push(outputValue);

  const fnBody = rest.replaceAll(
    /console.log\((.*?)\);/g,
    "registerOutput($1);"
  );

  return {
    fn: new Function(...extractArgsNames(first), fnBody),
    output: () => output,
  };
};

export { createFunction };
