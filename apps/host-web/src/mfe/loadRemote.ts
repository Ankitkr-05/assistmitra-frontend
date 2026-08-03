export const loadRemote = async <T>(
  loader: () => Promise<T>,
): Promise<T> => {
  return loader();
};