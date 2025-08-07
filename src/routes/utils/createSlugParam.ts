export const createSlugParam = ({
  key,
  value,
}: {
  key?: string;
  value: string;
}) => {
  if (!key || !value) {
    throw new Error('Both key and value must be provided');
  }
  return { [key]: value };
};
