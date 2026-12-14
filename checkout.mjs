export const createCheckout = ({ providers, selectProvider, nextAttemptKey }) => request =>
  providers[selectProvider()](request, nextAttemptKey());
