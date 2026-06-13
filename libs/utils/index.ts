import queryString, { StringifyOptions } from 'query-string';

type StringifyParamsInput = {
  params: Record<string, unknown>;
  option?: Partial<StringifyOptions>;
};

function camelToSnake(value: string) {
  return value.replace(/[\w]([A-Z])/g, (m) => `${m[0]}_${m[1]}`).toLowerCase();
}

const stringifyParams = ({ params, option }: StringifyParamsInput) => {
  return queryString.stringify(params, {
    arrayFormat: 'comma',
    encode: false,
    skipNull: true,
    skipEmptyString: true,
    ...option,
  });
};

function getCurrentDomain() {
  const parts = window.location.hostname.split('.');
  parts.shift();
  return parts.join('.');
}

function getUrlRoot(pathname?: string) {
  return pathname ? pathname.split('/')[1] : '';
}

export { stringifyParams, camelToSnake, getCurrentDomain, getUrlRoot };
