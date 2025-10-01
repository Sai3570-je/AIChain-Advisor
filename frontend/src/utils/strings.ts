export const shortenAddress = (address?: string | null, chars = 4) => {
  if (!address) return "--";
  return `${address.slice(0, chars + 2)}…${address.slice(-chars)}`;
};
