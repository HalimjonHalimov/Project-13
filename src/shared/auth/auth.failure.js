let onAuthFailure = null;

export const setAuthFailureHandle = (callback) => {
  onAuthFailure = callback;
};

export const triggerAuthFailure = () => {
  if (onAuthFailure) {
    onAuthFailure();
  }
};
