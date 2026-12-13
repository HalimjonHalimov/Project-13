let onAuthFailure = null;
let isAuthFailure = false;

export const setIsAuthFailure = () => {
  isAuthFailure = true;
};
export const resetIsAuthFailure = () => {
  isAuthFailure = false;
};

export const getIsAuthFailure = () => {
  return isAuthFailure;
};

export const setAuthFailureHandle = (callback) => {
  onAuthFailure = callback;
};

export const triggerAuthFailure = () => {
  if (onAuthFailure) {
    onAuthFailure();
  }
};
